---
name: booking-system
description: Complete reservation/booking flow - luxurious split-layout form with sticky summary, time slot pills, guest counter, occasion chips, Resend email delivery with branded HTML templates, Google Sheets logging via Apps Script webhook, plus full client setup documentation. Only run when the business takes reservations.
---

# booking-system

A reservation form that actually converts + a real backend that delivers bookings to the business owner's inbox and a Google Sheet.

## When to use

- Business takes reservations/appointments (restaurant, spa, hair salon, event venue, tours, consultations)
- User wants a working booking flow, not just a contact form
- Called by `pro-site-builder` when site-plan.md says booking is needed

## When NOT to use

- Business doesn't accept reservations (SaaS, retail, portfolio)
- Client already uses OpenTable / Calendly / etc. (use those, just embed)
- Contact form is enough (handle in `ui-components` / contact page)

## Output

Files:
- `src/app/booking/page.tsx` - the form UI
- `src/app/booking/layout.tsx` - metadata + SEO for the page
- `src/app/api/booking/route.ts` - POST handler (Resend + Sheets)
- `.env.local.example` - env var template
- `RESERVATION_SETUP.md` - client-facing setup guide

## Procedure

### Step 1: Install dependencies

```bash
npm install resend
```

### Step 2: Page structure

`src/app/booking/page.tsx` - split layout:

**Left column** (form):
- Section 1: When? (Calendar icon)
  - Date input (native type=date, styled)
  - Party size counter (+/- buttons) + presets (2, 4, 6, 8 pills)
  - Time slot pills split by Lunch / Dinner (not a dropdown)

- Section 2: Your Details (Users icon)
  - Full Name
  - Email + Phone (2 col)

- Section 3: Make it Special (Sparkles icon)
  - Occasion chips (Casual, Birthday, Anniversary, Date Night, Business, Family, Other) - togglable
  - Special Requests textarea

- Submit button (full width, mood-accent color)
- Loading state ("Submitting...") while fetch is in flight
- Error display if API fails

**Right column** (sticky sidebar):
- "Your Reservation" header
- Date / Time / Party Size (updates live as form changes)
- Occasion (if selected)
- "Need Assistance?" contact block
- "Reservation Policy" card with:
  - Hold time (e.g., 15 min past booking)
  - Cancellation window (e.g., 2 hours before)
  - Service charge note
  - Large party policy

### Step 3: API route

`src/app/api/booking/route.ts`:

```typescript
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { CONTACT_INFO, SITE_NAME } from "@/lib/constants";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate required fields
    const required = ["name", "email", "phone", "date", "time", "guests"];
    for (const field of required) {
      if (!body[field]) {
        return NextResponse.json(
          { success: false, message: `Missing: ${field}` },
          { status: 400 }
        );
      }
    }

    // Build branded HTML emails (see templates/email-templates.ts)
    const restaurantHtml = buildRestaurantEmail(body);
    const customerHtml = buildCustomerEmail(body);

    // Send via Resend if configured
    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);

      await resend.emails.send({
        from: `${SITE_NAME} <reservations@resend.dev>`,
        to: CONTACT_INFO.email,
        replyTo: body.email,
        subject: `New Reservation: ${body.name} - ${body.date} at ${body.time}`,
        html: restaurantHtml,
      });

      await resend.emails.send({
        from: `${SITE_NAME} <reservations@resend.dev>`,
        to: body.email,
        subject: `Your reservation at ${SITE_NAME}`,
        html: customerHtml,
      });
    }

    // Log to Google Sheets if configured
    if (process.env.GOOGLE_SHEET_WEBHOOK_URL) {
      await fetch(process.env.GOOGLE_SHEET_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ timestamp: new Date().toISOString(), ...body }),
      }).catch(e => console.error("Sheet log failed:", e));
    }

    return NextResponse.json({
      success: true,
      message: "Reservation received. We'll confirm within 24 hours.",
    });
  } catch (error) {
    console.error("Booking error:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please call us." },
      { status: 500 }
    );
  }
}
```

### Step 4: Email templates

Full HTML email template in `templates/email-templates.ts`. Two emails per submission:

1. **Restaurant/business receives**: full details, gold-accented card, "Reply to Guest" CTA button that opens mailto with pre-filled subject
2. **Customer receives**: "Your reservation is pending" with reservation summary, contact info for questions, branded footer

### Step 5: Env vars

`.env.local.example`:

```
# Get free API key at https://resend.com
RESEND_API_KEY=re_your_key_here

# Create Google Apps Script - see RESERVATION_SETUP.md
GOOGLE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
```

### Step 6: Setup documentation

Create `RESERVATION_SETUP.md` with full client walkthrough for:
1. Resend account + API key + custom domain (optional)
2. Google Sheet + Apps Script webhook deployment
3. Testing the flow
4. Troubleshooting

Copy the template from `templates/RESERVATION_SETUP.md.template`.

## Gotchas

1. **Without `RESEND_API_KEY`, the form "succeeds" silently** - logs to console, shows user success message. This is intentional (demo mode) but warn the client during handoff.

2. **Resend's free tier (3000/mo) and default `from: reservations@resend.dev`** - emails may land in spam initially. Setting up a custom domain DKIM takes 10 min but vastly improves deliverability.

3. **Google Apps Script deployment is finicky** - user MUST select "Execute as: Me" and "Who has access: Anyone" on deployment. If they pick "Only me", webhook returns 401 from your backend.

4. **Time slots should match business reality** - don't offer 11am bookings if the restaurant opens at 5pm. Pull hours from `constants.ts` and generate slots dynamically.

5. **Date input min should be today's date** - otherwise users can book in the past:
```tsx
const today = new Date().toISOString().split("T")[0];
<input type="date" min={today} />
```

6. **Large groups = different workflow** - businesses often want a separate process for parties > 10. Form should say "For parties of 10+, contact us directly" and show phone number.

7. **Email sending can take 2-3 seconds** - show loading state or user will click submit multiple times. Disable button while loading.

## Templates

- `templates/booking-page.tsx.template` - full form component
- `templates/api-route.ts.template` - API handler
- `templates/email-templates.ts` - branded HTML emails
- `templates/RESERVATION_SETUP.md.template` - client setup guide
