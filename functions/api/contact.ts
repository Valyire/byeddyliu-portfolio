interface ContactEnv {
  CF_ACCOUNT_ID?: string;
  CF_EMAIL_API_TOKEN?: string;
  DESTINATION_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  TURNSTILE_SECRET_KEY?: string;
  TURNSTILE_HOSTNAMES?: string;
}

interface PagesContext {
  request: Request;
  env: ContactEnv;
}

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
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

interface CloudflareEmailApiResponse {
  success?: boolean;
  errors?: Array<{ code?: number; message?: string }>;
  result?: {
    message_id?: string;
    delivered?: string[];
    queued?: string[];
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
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
  const subjectSuffix = (payload.subject ?? `Note from ${name}`).trim();
  const token = (payload.turnstileToken ?? "").trim();

  if (
    !name ||
    !email ||
    !message ||
    name.length > 120 ||
    message.length > 5000
  ) {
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
      return jsonResponse({ ok: false, error: "Verification rejected." }, 403);
    }
  }

  const accountId = (env.CF_ACCOUNT_ID ?? "").trim();
  const apiToken = (env.CF_EMAIL_API_TOKEN ?? "").trim();

  if (!accountId || !apiToken) {
    return jsonResponse({
      ok: false,
      fallbackMailto: true,
      error: "Cloudflare Email Sending credentials are not yet configured.",
    });
  }

  const fromEmail = (env.CONTACT_FROM_EMAIL || "hello@byeddyliu.com").trim();
  const toEmail = (env.DESTINATION_EMAIL || "toread001s@gmail.com").trim();
  const subject = `[byeddyliu.com] ${subjectSuffix}`;

  const textBody = [
    `Sender: ${name}`,
    `Reply-To: ${email}`,
    "",
    message,
  ].join("\n");

  const htmlBody = `
<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#161615;max-width:600px;line-height:1.65;">
  <p style="font-size:12px;color:#7C2D36;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 12px;">
    byeddyliu.com Correspondence
  </p>
  <p style="margin:0 0 6px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
  <p style="margin:0 0 18px;"><strong>Email:</strong> ${escapeHtml(email)}</p>
  <div style="border-top:1px solid rgba(22,22,21,0.12);padding-top:16px;white-space:pre-wrap;">${escapeHtml(message)}</div>
</div>
`.trim();

  try {
    const emailRes = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/email/sending/send`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiToken}`,
          "Content-Type": "application/json",
        },
        signal: AbortSignal.timeout(10_000),
        body: JSON.stringify({
          from: fromEmail,
          to: toEmail,
          reply_to: email,
          subject,
          text: textBody,
          html: htmlBody,
        }),
      }
    );

    const emailData =
      (await emailRes.json().catch(() => ({}))) as CloudflareEmailApiResponse;

    if (!emailRes.ok || emailData.success === false) {
      const apiMsg =
        emailData.errors?.[0]?.message ||
        `Cloudflare Email Sending API returned ${emailRes.status}.`;
      return jsonResponse(
        {
          ok: false,
          fallbackMailto: true,
          error: apiMsg,
        },
        502
      );
    }

    return jsonResponse({
      ok: true,
      mode: "cloudflare_email_sending",
      messageId: emailData.result?.message_id ?? null,
    });
  } catch {
    return jsonResponse(
      {
        ok: false,
        fallbackMailto: true,
        error: "Failed to reach Cloudflare Email Sending API.",
      },
      502
    );
  }
}

export async function onRequest(): Promise<Response> {
  return jsonResponse({ ok: false, error: "Method not allowed." }, 405);
}
