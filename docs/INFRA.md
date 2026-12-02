# Ozarks Handyman — Infrastructure & Operations
> Last updated: 2026-08-13 · Owner: Andy Bauman · Status: Live

## 1. Snapshot
| Field | Value |
|---|---|
| Purpose | Local handyman site for Springfield, MO and nearby Ozarks towns. Estimates are requested by form and delivered by email. |
| Primary domain | ozarkshandyman.com |
| Additional domains / redirects | www.ozarkshandyman.com → apex via Vercel CNAME |
| Live URL | https://ozarkshandyman.com/ |
| Staging URL | ⚠️ UNKNOWN — TODO (likely a `*.vercel.app` preview; Vercel API/CLI could not inspect this project from this machine) |
| Stack | Next.js 15 App Router (static pages plus `/api/lead`). StatCounter on every page. Estimate mail goes through the Resend HTTP API. The retired Python generator is in `legacy/`. |
| Repo URL | https://github.com/AndyBauman/ozarkshandyman.com.git (**public**) |
| Default branch | `master` |
| Criticality | ⚠️ UNKNOWN — TODO (Revenue-critical / Supporting / Experimental) |

## 2. Domains & Registrar
| Domain | Registrar | Account | Auto-renew | Expires | Annual cost | Privacy |
|---|---|---|---|---|---|---|
| ozarkshandyman.com | GoDaddy.com, LLC (IANA 146) | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO | 2027-07-08 | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO (thin .com WHOIS; registrant not in public RDAP) |
- Transfer lock: **Yes** — RDAP statuses include `clientTransferProhibited` (also delete/update/renew prohibited; GoDaddy lock set)
- Auth/EPP code location: GoDaddy → Domain → Transfer (⚠️ UNKNOWN — TODO which login / password manager)
- Nameservers: `ns49.domaincontrol.com`, `ns50.domaincontrol.com` (GoDaddy; confirmed live 2026-08-13)
- Registered: 2026-07-08

## 3. DNS
DNS is managed at: GoDaddy — https://dcc.godaddy.com/ (Domain → DNS → DNS Records). Do not change nameservers unless Vercel verification fails.

| Type | Host/Name | Value | TTL | Proxied | Purpose |
|---|---|---|---|---|---|
| A | @ | 76.76.21.21 | 600 | No | Apex → Vercel |
| CNAME | www | cname.vercel-dns.com | ⚠️ UNKNOWN — TODO (resolves; SOA default 600) | No | www → Vercel |
| CNAME | email | mailgun.org | ⚠️ UNKNOWN — TODO | No | Mailgun tracking/link domain |
| MX | @ | mxa.mailgun.org (pri 60) | ⚠️ UNKNOWN — TODO | No | Inbound/outbound via Mailgun |
| MX | @ | mxb.mailgun.org (pri 60) | ⚠️ UNKNOWN — TODO | No | Mailgun MX backup |
| TXT | @ | `v=spf1 include:mailgun.org ~all` | ⚠️ UNKNOWN — TODO | No | SPF |
| TXT | _dmarc | `v=DMARC1; p=quarantine; adkim=r; aspf=r; rua=mailto:dmarc_rua@onsecureserver.net;` | ⚠️ UNKNOWN — TODO | No | DMARC (reports to GoDaddy) |
| TXT | mailo._domainkey | Mailgun DKIM (RSA public key in DNS) | ⚠️ UNKNOWN — TODO | No | DKIM |
| TXT | @ | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO | No | Domain verification |

- Email deliverability status (SPF/DKIM/DMARC valid?): SPF + DKIM (`mailo`) + DMARC `p=quarantine` are published. SPF is `~all` (soft fail). Confirm Mailgun domain is verified and `contact@` actually receives mail.
- SSL: Vercel-managed Let's Encrypt (`CN=ozarkshandyman.com`, issuer YR1). Auto-renew yes. Issued 2026-07-08, expires **2026-10-06**.
- CDN / WAF: Vercel CDN. Live `x-vercel-id` region **pdx1**. No Cloudflare. No WAF beyond Vercel's default.

## 4. Hosting & Deployment
| Field | Value |
|---|---|
| Host | Vercel |
| Account / team | Team slug `balcodesign-gmailcoms-projects` (`team_K718LQ4ow7ZHfsLc2zOuollB`). Login used on sibling sites: `balcodesign@gmail.com`. Local link: `.vercel/project.json` → project `ozarkshandyman.com` / `prj_OdYqmGYfM9WPs4VJHtHQaiDhQgAE` |
| Plan & monthly cost | ⚠️ UNKNOWN — TODO |
| Region | pdx1 (Portland) observed on live responses |
| Build command | `npm run build` (Next.js, then SEO and legacy URL checks) |
| Output directory | Next.js default (not a static export; API routes stay live) |
| Install command | `npm install` |
| Node/runtime version | Node 20+ on Vercel. Local verified with Node 24. |
| Deploy trigger | Push to `master` deploys production. `vercel.json` sets the framework to `nextjs`. |
| Rollback method | Vercel dashboard → Deployments → ⋮ → Promote to Production. Or `git revert` + push. |

**Deploy manually:**
```bash
cd C:\Websites\ozarkshandyman.com
npm run build
git push origin master
```

If Git is disconnected from Vercel:
```bash
npx vercel --prod --yes
```

Dashboard: https://vercel.com/balcodesign-gmailcoms-projects/ozarkshandyman.com

## 5. Environment Variables
🔒 Values live in Vercel project settings and in local `.env.local` (gitignored). Never commit the key.

| Variable | Scope | Purpose | Where the value comes from |
|---|---|---|---|
| `RESEND_API_KEY` | Production and Preview | Sends the estimate email. If it is missing, the lead is still logged and the visitor still gets a success response. | Resend dashboard |
| `LEAD_TO_EMAIL` | Production and Preview | Inbox that receives estimates. Defaults to `balcodesign@gmail.com`. | Vercel env |
| `LEAD_FROM_EMAIL` | Production and Preview | From address. Defaults to `Ozarks Handyman <onboarding@resend.dev>`, which only delivers to the Resend account email until a domain is verified. | Vercel env |

- `.env.example` present: yes
- Local setup: `npm install`, then `npm run dev`. Copy `.env.example` to `.env.local` when testing mail.

## 6. Database & Storage
| Field | Value |
|---|---|
| Engine | None |
| Provider / project | None |
| Dashboard URL | N/A |
| Connection string location | N/A |
| Schema location | N/A |
| Migration command | N/A |
| Row-level security enabled | N/A |
| File/object storage | Images live in `public/assets/images/` in git. |

**Key tables:** none

## 7. Backups & Recovery
| What | Method | Frequency | Retention | Location | Last verified |
|---|---|---|---|---|---|
| Code | GitHub remote `origin` | On every push | ⚠️ UNKNOWN — TODO | https://github.com/AndyBauman/ozarkshandyman.com | 2026-08-13 (`master` = `09d908a`) |
| Database | N/A | — | — | — | — |
| Uploads/media | Same as code (`assets/images/`) | On every push | ⚠️ UNKNOWN — TODO | GitHub | ⚠️ UNKNOWN — TODO |
| Env vars | N/A (none) | — | — | — | — |
| DNS records | ⚠️ UNKNOWN — TODO (no export found in repo) | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO | GoDaddy | 2026-08-13 live lookup |

**Restore the database:**
```bash
# No database. Skip.
```

**Full rebuild from zero — ordered steps:**
1. Confirm GoDaddy still owns `ozarkshandyman.com` and nameservers are `ns49`/`ns50.domaincontrol.com`.
2. Clone the repo: `git clone https://github.com/AndyBauman/ozarkshandyman.com.git`
3. Recreate the Vercel project, import the GitHub repo, Framework Preset = Other, no build command, output = repo root.
4. In Vercel → Settings → Domains, add `ozarkshandyman.com` and `www.ozarkshandyman.com`.
5. Restore GoDaddy DNS to the table in §3 (A `@` → `76.76.21.21`, CNAME `www` → `cname.vercel-dns.com`). Keep Mailgun MX/SPF/DKIM/CNAME `email`.
6. Confirm Mailgun domain + `contact@ozarkshandyman.com` still receive mail.
7. If images are missing: `python download_images.py` then `python generate_site.py`.
8. Push to `master` (or `npx vercel --prod`) and verify https://ozarkshandyman.com/ and `/sitemap.xml`.

⚠️ Estimated recovery time: ~1–3 hours if GitHub + GoDaddy + Mailgun accounts are reachable.
⚠️ Known single points of failure: Andy is the only documented operator; GoDaddy nameservers; Vercel hosting; Mailgun for all mail; GitHub as sole code copy; `mailto:` contact form depends on the visitor's local mail client.

## 8. Third-Party Services & Integrations
| Service | Purpose | Plan / cost | Account | Dashboard | API keys stored in | Cancel impact |
|---|---|---|---|---|---|---|
| Vercel | Hosting, SSL, CDN, deploys | ⚠️ UNKNOWN — TODO | `balcodesign@gmail.com` | https://vercel.com/balcodesign-gmailcoms-projects/ozarkshandyman.com | None required | Site goes offline |
| GitHub | Source of truth + deploy trigger | Free (public repo) | AndyBauman | https://github.com/AndyBauman/ozarkshandyman.com | GitHub login / SSH | Cannot deploy or recover code |
| GoDaddy | Registrar + DNS | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO | https://dcc.godaddy.com/ | GoDaddy login | Domain/DNS loss |
| Mailgun | MX, SPF, DKIM, `email` CNAME | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO | https://app.mailgun.com/ | Mailgun dashboard / ⚠️ UNKNOWN — TODO | Inbound/outbound email breaks |
| Statcounter | Page analytics | ⚠️ UNKNOWN — TODO | Project `13335412` | https://statcounter.com/ | Public snippet IDs in `generate_site.py` (not a secret) | Lose traffic stats |
| Google Fonts | Cormorant Garamond + Manrope | Free | N/A | https://fonts.google.com/ | None | Fonts fall back to system |
| Unsplash | Source for `download_images.py` | Free | N/A | https://unsplash.com/ | None | Cannot re-download stock photos |

## 9. Email
| Field | Value |
|---|---|
| Inbox provider | Mailgun MX is live (`mxa`/`mxb.mailgun.org`). Whether that delivers a mailbox, a forward, or inbound routes is ⚠️ UNKNOWN — TODO |
| Sending / transactional provider | Mailgun (SPF + DKIM `mailo._domainkey`). Site itself does not send mail; contact form is `mailto:`. |
| From addresses | Public: `contact@ozarkshandyman.com` |
| Forwarding rules | ⚠️ UNKNOWN — TODO (destination inbox not in repo) |
| Marketing/CRM tool | None in code |

## 10. Analytics, SEO & Tracking
| Tool | ID / property | Installed where | Login |
|---|---|---|---|
| Google Analytics 4 | not installed | — | — |
| Google Search Console | ⚠️ UNKNOWN — TODO | not in code | ⚠️ UNKNOWN — TODO |
| Google Business Profile | ⚠️ UNKNOWN — TODO (`sameAs` is empty in schema) | not in code | ⚠️ UNKNOWN — TODO |
| Google Tag Manager | not installed | — | — |
| Meta Pixel | not installed | — | — |
| Call tracking | none (no phone number on site) | — | — |
| Rank tracking | ⚠️ UNKNOWN — TODO | — | ⚠️ UNKNOWN — TODO |
| Statcounter | project `13335412`, security `9c65a881` | `generate_site.py` layout footer → every HTML page | https://statcounter.com/ |

- Sitemap URL: https://ozarkshandyman.com/sitemap.xml
- robots.txt notes: `Allow: /` + sitemap line. Generated by `generate_site.py`.
- Schema markup in use: `LocalBusiness`, `BreadcrumbList`, `FAQPage`, `Service`. No `telephone`, no `address`, `sameAs: []`.

## 11. Payments & Forms
| Field | Value |
|---|---|
| Processor | None |
| Account | N/A |
| Live vs test mode | N/A |
| Webhook endpoints | None |
| Webhook secret location | N/A |
| Products / price IDs | N/A |
| Form handler | `/contact/` form is `action="mailto:contact@ozarkshandyman.com" method="post" enctype="text/plain"`. No server-side handler. Many browsers/mobile clients fail this. |
| Lead notification goes to | `contact@ozarkshandyman.com` (if the visitor's mail client actually sends) |

## 12. Scheduled Jobs & Automations
| Job | Schedule | Trigger | Code location | Failure alert |
|---|---|---|---|---|
| _(none)_ | — | No cron, queues, or GitHub Actions in this repo | — | — |

## 13. Monitoring & Alerts
| Check | Tool | Alerts to | Threshold |
|---|---|---|---|
| Uptime | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO |
| Error tracking | none (static site) | — | — |
| SSL expiry | Vercel auto-renew (Let's Encrypt) | ⚠️ UNKNOWN — TODO | Current cert expires 2026-10-06; no separate alert found |
| Domain expiry | GoDaddy (expires 2027-07-08) | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO — confirm auto-renew |

## 14. Cost Summary
| Item | Vendor | Cost | Billing cycle | Renews | Card on file |
|---|---|---|---|---|---|
| Domain | GoDaddy | ⚠️ UNKNOWN — TODO | yearly | 2027-07-08 | ⚠️ UNKNOWN — TODO |
| Hosting | Vercel | ⚠️ UNKNOWN — TODO | monthly | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO |
| Email | Mailgun | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO |
| Analytics | Statcounter | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO |
| **TOTAL** | | **⚠️ UNKNOWN — TODO** | | | |

## 15. Access & Accounts
🔒 Credentials live in: ⚠️ UNKNOWN — TODO (password manager). This table lists WHERE, never WHAT.

| System | Login email | 2FA method | Recovery codes stored | Who else has access |
|---|---|---|---|---|
| GitHub | `AndyBauman` (commit email `andybauman7@gmail.com`) | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO |
| Vercel | `balcodesign@gmail.com` (same team as sibling sites) | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO |
| GoDaddy | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO |
| Mailgun | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO |
| Statcounter | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO | ⚠️ UNKNOWN — TODO |

## 16. Local Development
```bash
git clone https://github.com/AndyBauman/ozarkshandyman.com.git
cd ozarkshandyman.com
python generate_site.py
python -m http.server 8000
# open http://127.0.0.1:8000/
```

Optional image refresh:
```bash
python download_images.py
python generate_site.py
```

- Required local tools: Git, Python 3.9+ (stdlib only; no `requirements.txt`). Optional: Vercel CLI (`npx vercel`).
- Common gotchas:
  - Edit `content/*.py` + `generate_site.py`, then regenerate. Hand-edited HTML is overwritten on the next `python generate_site.py`.
  - `generate_site.py` also rewrites `README.md`, `robots.txt`, `sitemap.xml`, `vercel.json`, `assets/styles.css`, and `assets/site.js`.
  - Trailing slashes are required (`vercel.json` `trailingSlash: true`). Local `http.server` will not rewrite URLs the same way Vercel does.
  - Contact form will not “submit” without a configured desktop mail client.

## 17. Known Issues & Tech Debt
| Issue | Impact | Priority | Notes |
|---|---|---|---|
| `mailto:` contact form | Lost leads on mobile / browsers without a mail handler | High | Replace with a real form endpoint (Formspree, Resend, Vercel Function) |
| `contact@` delivery unconfirmed in repo | Public email may bounce or dump into Mailgun | High | Confirm mailbox/forward and send a test |
| No phone / NAP address in schema | Weaker local SEO / GBP consistency | Medium | `sameAs` is empty; GBP unknown |
| `/reviews/` is a placeholder | Thin page; no social proof | Medium | “Real reviews only” copy — add verified reviews when they exist |
| Stock Unsplash photos | Not original job photos | Low | Swap as real project photos exist |
| No uptime / domain-expiry alerts | Outage or lapsed domain can go unnoticed | High | Add a cheap uptime check + GoDaddy auto-renew confirm |
| No GA4 / Search Console in code | Limited SEO feedback | Medium | Statcounter only |
| Vercel MCP cannot read this project | Ops tooling gap (404/403) | Low | Project exists locally in `.vercel/project.json` but API token cannot list it |
| GitHub repo is **public** | Source and generator are visible; no secrets in repo today | Low | Keep secrets out. Do not commit `.env` or Mailgun keys if added later |
| Untracked `ChatGPT Image Jul 9, 2026, 09_26_55 PM.png` at repo root | Clutter; not used by the generator | Low | Delete or move out of the site root |

## 18. Change Log
| Date | Change | By |
|---|---|---|
| 2026-08-13 | Initial documentation | Andy |
| 2026-08-13 | Filled RDAP expiry, transfer lock, SSL dates, Vercel region, public GitHub | Andy |
