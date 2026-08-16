# Deploying to Exabytes EBiz 17 AI Plus (Plesk, static hosting)

This site is a **static export** — `next build` produces a plain folder of
HTML/CSS/JS with no Node.js server required. That's what makes it deployable
on shared Plesk hosting, which has no persistent Node runtime.

## 1. Build

```bash
npm install
npm run build
```

This creates an `out/` folder containing the entire site as static files.

## 2. Upload to Plesk

1. Log in to Plesk (via your Exabytes client portal → **My Services** → the
   EBiz 17 AI Plus plan → **Plesk**).
2. Open **File Manager** for the `wzmb.my` domain.
3. Go to `httpdocs/` (this is the web root for the domain).
4. Delete/back up whatever's currently there (the old site).
5. Upload the **contents** of the local `out/` folder — not the `out` folder
   itself — into `httpdocs/`, so `index.html` sits directly at
   `httpdocs/index.html`.
   - Either zip `out/` locally, upload the zip via File Manager, then use
     File Manager's "Extract" on it inside `httpdocs/`, or
   - Use an FTP client (FileZilla, Cyberduck) with the FTP credentials from
     Plesk → **Websites & Domains** → **FTP Access**.

That's it — no build step runs on the server; you're just uploading
already-built static files.

## 3. Routing note (trailing slashes)

`next.config.ts` sets `trailingSlash: true`, which is why every route exports
as `folder/index.html` rather than `folder.html`. Apache/Nginx under Plesk
serve `index.html` inside a folder automatically for a request to that
folder's URL, so this avoids needing any custom rewrite rules. If you ever
add more pages later, keep this setting rather than switching it off.

## 4. SSL, CDN, and performance

The EBiz 17 AI Plus plan already includes a free, unlimited SSL certificate
(usually auto-issued via Plesk's "Let's Encrypt" toggle under **SSL/TLS
Certificates** — turn it on for `wzmb.my` and `www.wzmb.my` if not already
active) and sits in a Tier 3 Malaysia data center, which is what actually
delivers the low-latency, fast-loading experience this cinematic build needs
for local visitors. No extra CDN is required to meet the brief's performance
goals; if you want one later (e.g. Cloudflare, in front of the domain) that's
a DNS-level change, not a rebuild.

## 5. Setting up analytics (you don't have IDs yet)

The site ships with a Google Analytics 4 slot that stays inactive until you
provide a real measurement ID — nothing breaks or shows an error in the
meantime.

1. Go to [analytics.google.com](https://analytics.google.com), create a
   property for `wzmb.my` (Admin → Create Property).
2. Under that property, create a **Web** data stream for `https://wzmb.my`.
3. Copy the **Measurement ID** shown (format `G-XXXXXXXXXX`).
4. In this project's `.env.local` (copy `.env.example` if you haven't yet),
   set:
   ```
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```
5. Re-run `npm run build` and re-upload `out/` — env vars are baked in at
   build time for a static export, so this step always needs a rebuild.

If you'd rather use Google Tag Manager instead of GA4 directly, say so and
the script slot in `app/layout.tsx` can be swapped to a GTM container script.

## 6. Setting up the contact form (EmailJS)

1. Create a free account at [emailjs.com](https://www.emailjs.com).
2. Add an **Email Service** (e.g. connect your `support@wzmb.my` inbox or a
   Gmail account) — this gives you a **Service ID**.
3. Create an **Email Template** with fields matching what the form sends:
   `from_name`, `phone`, `reply_to`, `message`, `package_interest` — this
   gives you a **Template ID**.
4. Copy your account's **Public Key** from Account → General.
5. Fill these three values into `.env.local`:
   ```
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=...
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=...
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=...
   ```
6. Rebuild and re-upload. The inline "form isn't connected yet" notice in the
   contact section disappears automatically once all three are set.

## 7. WhatsApp number

Set `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` to your real WhatsApp
number in international format, digits only (e.g. `60123456789` for a
Malaysian `+60 12-345 6789` number), then rebuild.

## 8. Custom domain / DNS

If `wzmb.my`'s DNS isn't already pointed at this Exabytes hosting, that's a
one-time change at your domain registrar (or Exabytes' own DNS manager if
the domain was registered there) — point the A record at the hosting IP
shown in Plesk, and the CNAME for `www` at `wzmb.my`.
