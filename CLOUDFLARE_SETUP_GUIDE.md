# Cloudflare Setup Guide (`byeddyliu.com`)

Checklist for enabling native Cloudflare Email Sending, Turnstile bot protection, R2 document hosting, and Zero Trust Access on top of the Cloudflare Pages project `byeddyliu`.

---

## 1. Cloudflare Email Sending (REST API for `/api/contact`)

Because Cloudflare Pages Functions cannot bind `send_email` directly in the Pages Dashboard UI, `/functions/api/contact.ts` calls Cloudflare's Email Sending REST API directly:

`POST https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/email/sending/send`

### Setup Steps
1. **Onboard Domain**:
   - In the Cloudflare Dashboard, open **Email -> Email Sending** for `byeddyliu.com`.
   - Confirm DNS records (SPF, DKIM, and DMARC) are provisioned cleanly so `hello@byeddyliu.com` is an authorized sender.
2. **Verify Recipient Address** (if using a Gmail destination during sandbox/routing):
   - Ensure `toread001s@gmail.com` is verified if required by your plan/routing rules.
3. **Create a Scoped API Token**:
   - Go to **My Profile -> API Tokens -> Create Custom Token**.
   - Permission: `Account` -> `Email Sending` -> `Edit`.
   - Account Resources: Include your target account (`6c2b513a2e592804b9a74ce640d8d2c9`).
4. **Add Environment Variables in Cloudflare Pages**:
   - Open **Workers & Pages -> `byeddyliu` -> Settings -> Variables and Secrets** (add to **Production** and **Preview** if desired):
     - `CF_ACCOUNT_ID`: Your Cloudflare Account ID
     - `CF_EMAIL_API_TOKEN` *(Encrypted Secret)*: Scoped token created above
     - `DESTINATION_EMAIL`: `toread001s@gmail.com` *(optional; defaults to `toread001s@gmail.com`)*
     - `CONTACT_FROM_EMAIL`: `hello@byeddyliu.com` *(optional; defaults to `hello@byeddyliu.com`)*

Once bound, redeploy (or trigger a new Pages deployment) and test submitting the correspondence form on `/about`. Without `CF_ACCOUNT_ID` and `CF_EMAIL_API_TOKEN`, `/api/contact` degrades cleanly to `{ ok: false, fallbackMailto: true }` and presents a direct `mailto:` link.

---

## 2. Cloudflare Turnstile (Optional Bot Protection)

1. In Cloudflare Dashboard -> **Turnstile -> Add Widget**:
   - Allowed Domains: `byeddyliu.com`, `www.byeddyliu.com` (and `localhost` / `127.0.0.1` for local development if using a separate dev widget).
   - Mode: `Managed`.
2. Bind in **Pages -> Settings -> Variables and Secrets**:
   - `NEXT_PUBLIC_TURNSTILE_SITE_KEY`: Widget sitekey *(available at build time)*
   - `TURNSTILE_SECRET_KEY` *(Encrypted Secret)*: Widget secret
   - `TURNSTILE_HOSTNAMES`: `byeddyliu.com,www.byeddyliu.com`

---

## 3. Cloudflare R2 Document Hosting (Optional `docs.byeddyliu.com`)

1. Create an R2 bucket (e.g. `byeddyliu-docs`) and connect custom domain `docs.byeddyliu.com`.
2. Upload PDF manuscripts (`costs-of-war-capitol-hill-brief.pdf`, `westernization-paradox.pdf`, `phd-research-proposal.pdf`, and the three CV PDFs from `/public/docs/`).
3. Set build-time variable in Pages:
   - `NEXT_PUBLIC_DOCS_BASE_URL`: `https://docs.byeddyliu.com`
4. Trigger a rebuild so `config/site.ts` resolves `DOCS_ASSETS` directly from R2.

---

## 4. Cloudflare Zero Trust Access for `/dossier`

`/dossier` is marked `noindex, nofollow` via both `app/dossier/page.tsx` and `public/_headers`, and excluded from `robots.txt` and `sitemap.xml`.

To gate `/dossier` behind login:
1. Open **Zero Trust -> Access -> Applications -> Add an application -> Self-hosted**.
2. Set domain/path to `byeddyliu.com` with path `dossier*`.
3. Add an **Allow** policy matching approved reviewer emails or identity providers.
