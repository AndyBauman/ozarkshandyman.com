# Ozarks Handyman

Next.js site for [ozarkshandyman.com](https://ozarkshandyman.com). It covers small repairs and punch lists in Springfield, Missouri and nearby Ozarks towns.

## Develop

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` if you want the estimate form to send mail through Resend. Without `RESEND_API_KEY`, the form still accepts the lead and logs it. The visitor is not shown a mail error.

## Production

```bash
npm run build
npm start
```

`npm run build` runs the Next.js build, then checks titles, descriptions, word counts, FAQ schema, and the legacy URLs that must stay live.

After a production deploy, `npm run indexnow` submits the public URLs. Set `RESEND_API_KEY` in Vercel for Production and Preview. `LEAD_TO_EMAIL` defaults to `balcodesign@gmail.com`. `LEAD_FROM_EMAIL` defaults to `Ozarks Handyman <onboarding@resend.dev>`.

The old Python generator is in `legacy/`. Do not run it to publish the site.
