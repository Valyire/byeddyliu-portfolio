interface ContactEnv {
  TURNSTILE_SECRET_KEY?: string;
  TURNSTILE_HOSTNAMES?: string;
  RESEND_API_KEY?: string;
  CONTACT_FROM_EMAIL?: string;
  CONTACT_TO_EMAIL?: string;
  EMAIL_WEBHOOK_URL?: string;
}

interface PagesContext {
  request: Request;
  env: ContactEnv;
}

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
  botcheck?: string;
  turnstileToken?: string;
}

interface SiteverifyResult {
  success: boolean;
  action?: string;
  hostname?: string;
  "error-codes"?: string[];
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const { request, env } = context;

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return jsonResponse({ ok: false, error: "Invalid JSON payload." }, 400);
  }

  // Silently ignore honeypot submissions
  if (payload.botcheck && payload.botcheck.trim().length > 0) {
    return jsonResponse({ ok: true });
  }

  const name = (payload.name ?? "").trim();
  const email = (payload.email ?? "").trim();
  const message = (payload.message ?? "").trim();
  const token = (payload.turnstileToken ?? "").trim();

  if (!name || !email || !message || name.length > 120 || message.length > 5000) {
    return jsonResponse(
      { ok: false, error: "Name, email, and message are required." },
      400
    );
  }

  // Canonical Cloudflare Turnstile Siteverify when TURNSTILE_SECRET_KEY is bound
  if (env.TURNSTILE_SECRET_KEY) {
    const expectedHostnames = new Set(
      (env.TURNSTILE_HOSTNAMES ?? "byeddyliu.com,www.byeddyliu.com")
        .split(",")
        .map((h) => h.trim())
        .filter(Boolean)
    );

    if (!token || token.length > 2048 || expectedHostnames.size === 0) {
      return jsonResponse(
        { ok: false, error: "Verification challenge incomplete." },
        403
      );
    }

    let verification: SiteverifyResult;
    try {
      const form = new URLSearchParams({
        secret: env.TURNSTILE_SECRET_KEY,
        response: token,
      });
      const clientIp = request.headers.get("CF-Connecting-IP");
      if (clientIp) form.set("remoteip", clientIp);

      const verifyRes = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          signal: AbortSignal.timeout(10_000),
          body: form,
        }
      );

      if (!verifyRes.ok) {
        return jsonResponse(
          { ok: false, error: "Verification check unavailable." },
          403
        );
      }
      verification = (await verifyRes.json()) as SiteverifyResult;
    } catch {
      return jsonResponse(
        { ok: false, error: "Verification check failed." },
        403
      );
    }

    if (
      !verification.success ||
      verification.action !== "contact" ||
      !verification.hostname ||
      !expectedHostnames.has(verification.hostname)
    ) {
      return jsonResponse(
        { ok: false, error: "Verification rejected." },
        403
      );
    }
  }

  const recipient = env.CONTACT_TO_EMAIL || "hello@byeddyliu.com";
  const sender = env.CONTACT_FROM_EMAIL || "notes@byeddyliu.com";

  if (env.RESEND_API_KEY) {
    const mailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `byeddyliu.com Correspondence <${sender}>`,
        to: [recipient],
        reply_to: email,
        subject: `[byeddyliu.com] Note from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!mailRes.ok) {
      return jsonResponse(
        {
          ok: false,
          fallbackMailto: true,
          error: "Edge mail relay declined request.",
        },
        502
      );
    }

    return jsonResponse({ ok: true, mode: "edge" });
  }

  if (env.EMAIL_WEBHOOK_URL) {
    const hookRes = await fetch(env.EMAIL_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message, to: recipient }),
    });
    if (!hookRes.ok) {
      return jsonResponse(
        { ok: false, fallbackMailto: true, error: "Relay webhook failed." },
        502
      );
    }
    return jsonResponse({ ok: true, mode: "webhook" });
  }

  return jsonResponse({
    ok: false,
    fallbackMailto: true,
    error: "Edge email secret is not yet bound.",
  });
}

export async function onRequest(): Promise<Response> {
  return jsonResponse({ ok: false, error: "Method not allowed." }, 405);
}
