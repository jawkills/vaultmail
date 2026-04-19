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
# VaultMail - Private, Serverless Disposable Mail

![VaultMail Banner](public/readme-banner.png)

A premium, privacy-focused disposable email service built with **Next.js** and **MongoDB**. Features real-time inbox updates, custom domain support, and configurable privacy settings.

![License](https://img.shields.io/badge/license-MIT-blue.svg) ![Next.js](https://img.shields.io/badge/Next.js-15-black) ![MongoDB](https://img.shields.io/badge/MongoDB-47A248)

## ✨ Features

-   **🛡️ Privacy First**: Emails are stored in short-lived MongoDB records with auto-expiry logic.
-   **⚙️ Configurable Retention**: Users can set email lifespan from **30 minutes** to **1 week**.
-   **🌐 Custom Domains**: Bring your own domain via Cloudflare or Mailgun (Manage Domains GUI included).
-   **⚡ Real-time**: Instant email delivery and inbox updates.
-   **🎨 Premium UI**: Glassmorphism aesthetic, Dark Mode, and responsive mobile design.
-   **📜 History**: Locally stored history of generated addresses for quick access.
-   **🔗 Pretty URLs**: Shareable links like `https://app.com/user@domain.com`.

## 🏗️ Architecture

1.  **Incoming Mail**: DNS MX Records point to your email routing service (Cloudflare/Mailgun).
2.  **Webhook**: The service forwards the raw email to `https://your-app.com/api/webhook`.
3.  **Processing**: The app parses the email, checks user retention settings, and stores it in **MongoDB**.
4.  **Frontend**: The Next.js UI polls the API to display emails for the current address.

## 🚀 Deployment Guide

### 1. Deploy to Vercel

Clone this repository and deploy it to Vercel.

### 2. Configure Database (MongoDB)

Provision a MongoDB database (MongoDB Atlas or self-hosted) and set the connection string in Vercel:

*   `MONGODB_URI`
*   `MONGODB_DB` (optional, defaults to `vaultmail`)

### 3. Configure Email Forwarding

You need a service to receive SMTP traffic and forward it to your app's webhook.

#### Recommended: Cloudflare Email Workers (Free)
We include a pre-configured worker in the `worker/` directory.

1.  **Setup Cloudflare**:
    *   Add your domain to Cloudflare.
    *   Enable **Email Routing** in the Cloudflare Dashboard.

2.  **Deploy the Worker**:
    ```bash
    cd worker
    npm install
    # Configure worker environment variables in Cloudflare (or via wrangler)
    # Required:
    #   WEBHOOK_URL=https://your-vercel-app.vercel.app/api/webhook
    # Optional (forward specific domains to a verified Email Routing address):
    #   FORWARD_DOMAINS=example.com,anotherdomain.com
    #   FORWARD_EMAIL=verified@yourdomain.com
    npm run deploy
    ```

3.  **Route Emails**:
    *   In Cloudflare Email Routing > **Routes**.
    *   Create a "Catch-All" route.
    *   Action: `Send to Worker` -> Destination: `dispomail-forwarder` (or whatever you named it).

4.  **Optional: GitHub Actions Deploy**:
    *   Set repository secrets:
        *   `CLOUDFLARE_API_TOKEN`
        *   `CLOUDFLARE_ACCOUNT_ID`
        *   `WEBHOOK_URL` (required)
        *   `FORWARD_DOMAINS` (optional)
        *   `FORWARD_EMAIL` (optional)
    *   Pushing changes under `worker/` will trigger `.github/workflows/worker-deploy.yml`.
    *   The workflow syncs the listed secrets on deploy so values stay consistent across redeploys.

## 🛠️ Local Development

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Environment Setup**:
    Create `.env.local` and add your MongoDB credentials:
    ```env
    MONGODB_URI="your-connection-string"
    MONGODB_DB="vaultmail"
    # Optional: enable Google AdSense auto ads
    NEXT_PUBLIC_ADSENSE_CLIENT_ID="ca-pub-xxxxxxxxxxxxxxxx"
    ```

3.  **Run Development Server**:
    ```bash
    npm run dev
    ```

## 📚 API Documentation (Temporary Email)

### 1) Fetch Inbox

Ambil daftar email untuk alamat sementara.

**Endpoint**
```
GET /api/inbox?address=nama@domain.com
```

**Response**
```json
{
  "emails": [
    {
      "id": "uuid",
      "from": "sender@example.com",
      "to": "nama@domain.com",
      "subject": "Hello",
      "text": "Plain text",
      "html": "<p>Plain text</p>",
      "attachments": [],
      "receivedAt": "2025-01-01T00:00:00.000Z",
      "read": false
    }
  ]
}
```

### 2) Webhook (Inbound Email)

Email routing service (Cloudflare/Mailgun) mengirim email ke endpoint ini.

**Endpoint**
```
POST /api/webhook
```

**JSON Body Example**
```json
{
  "from": "sender@example.com",
  "to": "nama@domain.com",
  "subject": "Hello",
  "text": "Plain text message",
  "html": "<p>Plain text message</p>",
  "attachments": []
}
```

**Response**
```json
{ "success": true, "id": "uuid" }
```

### 3) Download Email / Attachment

**Endpoint**
```
GET /api/download?address=nama@domain.com&emailId=uuid&type=email
GET /api/download?address=nama@domain.com&emailId=uuid&type=attachment&index=0
```

### 4) Retention Settings (Read Only)

**Endpoint**
```
GET /api/retention
```

**Response**
```json
{
  "seconds": 86400,
  "updatedAt": "2025-01-01T00:00:00.000Z"
}
```

## 📜 License

MIT License. Feel free to fork and deploy your own private email shield.
