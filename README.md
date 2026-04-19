# Vaultmail

Operator deployment notes for this worktree.

This repository is a `vaultmail` import targeted at Vercel. It is not the original Dispoflare Cloudflare Pages and KV deployment.

## Architecture

- Main app: Next.js app deployed to Vercel
- Database: MongoDB, required for app storage and admin settings
- Inbound email: Cloudflare Email Routing -> Cloudflare Worker -> Vercel `POST /api/webhook`
- Worker responsibility: parse inbound email, optionally forward a copy, then send normalized payloads to the Vercel webhook

If you deploy this as a Cloudflare Pages app, you will provision the wrong stack.

## Preserved Domains

Keep these domains available in the Vaultmail deployment:

- `bukanrst.online`
- `digitalinid.cloud`
- `halimwin.my.id`
- `bukanrst.my.id`
- `antek2asing.web.id`
- `akupunjing.my.id`

## What Must Exist Before Deploy

- A Vercel project for the Next.js app
- A MongoDB deployment reachable from Vercel
- Cloudflare zones for the preserved domains
- Cloudflare Email Routing enabled for those domains
- A Cloudflare Worker deployed from `worker/` and wired to receive routed email

## Required Environment Values

### Vercel app

Required:

- `MONGODB_URI`: MongoDB connection string
- `MONGODB_DB`: database name, default example is `vaultmail`
- `ADMIN_PASSWORD`: password for the admin login API

Recommended for production:

- `CRON_SECRET`: shared secret for calling `GET /api/cron/domain-expiration`

Optional:

- `ATTACHMENT_MAX_BYTES`: max stored attachment size in bytes, defaults to `2000000`
- `NEXT_PUBLIC_ADSENSE_CLIENT_ID`: AdSense client ID if ads are enabled
- `NEXT_PUBLIC_DEFAULT_LOCALE`: optional frontend locale override

### Cloudflare Worker

Required:

- `WEBHOOK_URL`: full Vercel webhook URL, for example `https://<your-app>.vercel.app/api/webhook`
- `FORWARD_DOMAINS`: comma-separated allowlist of domains that should be accepted and optionally copied onward

Optional:

- `FORWARD_EMAIL`: if set, the worker forwards matching inbound messages to this mailbox before posting to the webhook

Suggested domain list for `FORWARD_DOMAINS`:

```text
bukanrst.online,digitalinid.cloud,halimwin.my.id,bukanrst.my.id,antek2asing.web.id,akupunjing.my.id
```

## Deployment Flow

Follow these steps in order.

1. Create MongoDB.
2. Create a database for Vaultmail, for example `vaultmail`.
3. Create a database user and network access rules so the Vercel app can connect.
4. In Vercel, create a new project from this repository root.
5. Add the app environment variables in Vercel:

```text
MONGODB_URI=<mongodb connection string>
MONGODB_DB=vaultmail
ADMIN_PASSWORD=<strong admin password>
CRON_SECRET=<shared secret>
ATTACHMENT_MAX_BYTES=2000000
NEXT_PUBLIC_ADSENSE_CLIENT_ID=<optional>
NEXT_PUBLIC_DEFAULT_LOCALE=<optional>
```

6. Deploy the app to Vercel.
7. Confirm the deployed app is reachable and note the production URL.
8. Deploy the Cloudflare Worker from `worker/`.
9. In the worker environment, set:

```text
WEBHOOK_URL=https://<your-app>.vercel.app/api/webhook
FORWARD_DOMAINS=bukanrst.online,digitalinid.cloud,halimwin.my.id,bukanrst.my.id,antek2asing.web.id,akupunjing.my.id
FORWARD_EMAIL=<optional mailbox for copies>
```

10. For each preserved domain, enable Cloudflare Email Routing and point routing rules at the deployed worker.
11. Ensure inbound mail for each domain reaches the worker rather than an old Dispoflare target.
12. Open the Vaultmail admin UI and seed the managed domain configuration with the preserved domains listed above.
13. Send a test email to one inbox on each domain.
14. Verify the request reaches the Vercel webhook and the inbox appears in the app.
15. If you use the domain expiration cron endpoint, call `GET /api/cron/domain-expiration` with header `x-cron-secret: <CRON_SECRET>` from your scheduler.

## Post-Deploy Operator Checks

- App loads from Vercel, not Cloudflare Pages
- Admin login works with `ADMIN_PASSWORD`
- MongoDB is connected and inbox data persists
- Worker can post successfully to `/api/webhook`
- Cloudflare Email Routing is enabled for all preserved domains
- Managed domains in admin settings match the preserved domain list

## Local Notes

- App development: `npm install` then `npm run dev`
- App production build check: `npm run build`
- Worker deploy: run Wrangler commands from `worker/`

## Important Correction

This README intentionally replaces the stale Dispoflare instructions. This worktree should not be deployed as:

- Cloudflare Pages frontend
- Cloudflare KV-backed Dispoflare app

The correct production shape here is Vercel + MongoDB + Cloudflare Email Routing worker forwarding into the Vercel webhook.
