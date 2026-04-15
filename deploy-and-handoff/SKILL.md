---
name: deploy-and-handoff
description: Ship the site - git init to GitHub (with gh CLI Windows fallback), Vercel deployment with env vars, custom domain guide, legal pages (privacy policy, cookies banner, accessibility statement - localized by region), developer credit in footer, client onboarding doc. Final skill in the pipeline.
---

# deploy-and-handoff

Ships the site to production and hands it off to the client with everything they need.

## When to use

- After `seo-complete` (last skill in pipeline)
- User wants to deploy an existing site
- Handing over a finished site to a client

## When NOT to use

- Mid-build (don't deploy incomplete work)
- Client doesn't want the site public yet (skip deploy, do docs only)

## Output

- Site deployed (or ready to deploy)
- GitHub repo pushed
- Legal pages added
- `DEPLOYMENT.md` - deploy instructions
- `CLIENT_ONBOARDING.md` - how to edit content, handle bookings, etc.
- Developer credit wired into footer

## Procedure

### Step 1: Git setup

```bash
cd <project>
git init -b main
```

Check `.gitignore` excludes:
- `.env*` (with `!.env.local.example` exception)
- `node_modules`
- `.next`
- `.claude/` (workspace settings)
- `*.log`

Stage + commit:
```bash
git add -A
git -c user.email="<owner-email>" -c user.name="<owner-name>" commit -m "Initial commit: <Business Name> website"
```

### Step 2: GitHub repo

**If `gh` CLI available:**
```bash
gh repo create <name> --public  # or --private
gh repo view --web
```

**If `gh` CLI not installed (common on Windows):**
- User creates repo manually at https://github.com/new
- No README/gitignore/license (we have them)
- Copy the repo URL
- Then:
```bash
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

### Step 3: Vercel deployment

Option A - one-click (recommended):
1. User goes to https://vercel.com/new
2. Signs in with GitHub
3. Imports the repo
4. Vercel auto-detects Next.js
5. Click Deploy
6. Done in ~2 min

Option B - CLI:
```bash
npm install -g vercel
vercel
```

### Step 4: Environment variables on Vercel

In Vercel project settings -> Environment Variables, add:

```
NEXT_PUBLIC_SITE_URL=https://<real-domain>
RESEND_API_KEY=re_...  (if booking-system used)
GOOGLE_SHEET_WEBHOOK_URL=...  (if booking-system used)
NEXT_PUBLIC_GA_ID=G-...  (if GA4 enabled)
```

Redeploy so changes take effect.

### Step 5: Custom domain (if applicable)

1. Buy domain (Namecheap, Porkbun, GoDaddy - ~$10-15/year)
2. Vercel project -> Settings -> Domains -> Add
3. Update DNS records per Vercel's instructions
4. Wait 1-24 hours for DNS propagation
5. Update `NEXT_PUBLIC_SITE_URL` in Vercel env vars to new domain
6. Redeploy

### Step 6: Legal pages

Required by region based on site-plan.md:

**Privacy Policy** - required everywhere. Create `src/app/privacy/page.tsx`.
**Cookie Banner** - EU/UK required, good practice elsewhere.
**Accessibility Statement** - US-required for ADA compliance.
**Data Privacy Policy (Philippines)** - required under DPA 10173.

Use the templates in `references/legal-pages/`:
- `privacy-policy-ph.md.template` - Philippines Data Privacy Act
- `privacy-policy-eu.md.template` - GDPR
- `privacy-policy-us.md.template` - Generic US (CCPA-aware)
- `cookies-banner-component.tsx.template`
- `accessibility-statement.md.template`

Add links to footer under a "Legal" column.

### Step 7: Cookie banner implementation

Install:
```bash
npm install vanilla-cookieconsent
```

Create `src/components/CookieConsent.tsx` - see template. Configure:
- Essential cookies only (no consent needed)
- Analytics cookies (consent required)
- Marketing cookies (consent required if applicable)

Style to match site mood.

### Step 8: Developer credit

In `src/lib/constants.ts`:

```ts
export const DEVELOPER = {
  name: "<Your Name>",
  tagline: "Looking to build a website like this for your business?",
  cta: "Get in touch",
  email: "<your-email>",
  mailto: "mailto:<your-email>?subject=Website Inquiry",
};
```

Footer renders this in the bottom-right (desktop) / centered (mobile) with a `</>` icon + mailto link. See `ui-components` Footer template.

### Step 9: Client onboarding doc

Create `CLIENT_ONBOARDING.md`:

```markdown
# <Business Name> Website - Owner's Guide

Welcome! Here is how to manage your new website.

## How to get reservations

Reservations are emailed to <client-email> within seconds of submission.

1. Open your Gmail
2. Look for subject "New Reservation: ..."
3. Reply directly to confirm or adjust with the guest

All reservations are also logged in this Google Sheet:
<sheet-url>

## How to update content

(If static): Content changes require me to update the site files. Email me the change and I'll push it live within 24 hours.

(If CMS added): Log in at <cms-url> with your credentials. Edit text, upload photos, publish.

## How to update photos

1. Take photos (1920px wide minimum)
2. Compress at tinypng.com (under 500KB each)
3. Email them to me OR drop in the Google Drive folder: <url>
4. I'll update the gallery within 24 hours

## How to monitor your site

- **Google Search Console**: <url> (shows search performance)
- **Google Business Profile**: <url> (shows map listing + reviews)
- **Vercel dashboard**: <url> (shows site uptime)
- **Analytics**: <url> (optional)

## Contact

If anything breaks or you need changes:
- Email: <your-email>
- Response time: within 24 hours

## Renewals / ongoing costs

- Domain: <provider> - about $15/year - renews <date>
- Hosting: Vercel - free on hobby plan
- Email sending (Resend): free up to 3000 emails/month
```

### Step 10: Post-launch SEO (from seo-complete)

Walk through `SEO_SETUP.md` with client:
1. Google Search Console
2. Google Business Profile (video verification)
3. Citation building

## Gotchas

1. **`gh` CLI not installed on Windows by default.** Install with `winget install GitHub.cli` or have user create repo manually.

2. **Vercel env vars require redeploy to take effect.** Add vars, then click Redeploy.

3. **DNS can take up to 24 hours.** Don't panic if custom domain doesn't work immediately. Use `dig` or `nslookup` to check.

4. **Vercel subdomain (*.vercel.app) doesn't support email.** Can't receive email at `info@project.vercel.app`. If user tried to verify something via email at that address, it won't work - use HTML file / tag verification instead.

5. **Private repo + free Vercel = fine.** Vercel hobby tier supports private repos.

6. **Legal pages must match actual practices.** Don't copy a template and lie about what you do. If the site doesn't collect emails, don't say it does.

7. **Cookie banner is legally required in EU even if you only use essential cookies.** The banner must still appear to disclose what's used.

8. **Client onboarding doc is the most underrated deliverable.** Clients forget how to do things. Written instructions = fewer support emails.

## References

- `references/vercel-deploy.md` - step-by-step screenshots
- `references/google-business-profile.md` - video verification guide
- `references/search-console.md` - GSC setup + sitemap submission
- `references/legal-pages/` - all legal templates by region
