# Rare Input

Single-page site built with Next.js and Tailwind CSS.

```bash
npm install
npm run dev
```

## Contact form

Enquiries go to a Google Sheet and to email through Resend. Set these environment variables in Vercel, then redeploy:

| Variable | Value |
| --- | --- |
| `SHEETS_WEBHOOK_URL` | Web app URL from `docs/google-sheet.gs` |
| `SHEETS_SECRET` | Same text as the script's `SECRET` property |
| `RESEND_API_KEY` | API key from Resend |
| `CONTACT_FROM_EMAIL` | Sender on a domain verified in Resend |
| `CONTACT_TO_EMAIL` | Address that receives enquiries |
