# SURRENDER Academy — Enrollment and Billing Activation

## Current state
- `academy-enroll.html` is the enrollment/student-login landing page.
- `academy-membership-config.js` intentionally has blank public IDs.
- `academy-membership.js` loads the official hosted Memberstack script **only** after a valid `app_` ID exists.
- Student signup/login and paid checkout are **not live** until you configure the external Memberstack app and Stripe payments.
- `academy-dashboard.html` is still a **public preview**; browser-only journal and lesson progress do not synchronize with member accounts. It must not be represented as protected course content.

## One-time setup owned by the site administrator
1. Create a Memberstack account and new app at https://app.memberstack.com/ . Select a custom HTML / script-tag website.
2. Register the actual live Academy domain in Memberstack, including the GitHub Pages domain if that is where you are testing.
3. Test member signup and login in Memberstack Test Mode. Copy the public Memberstack App ID (`app_...`).
4. Connect your Stripe account *within Memberstack*. Never save Stripe secret keys, bank information, or passwords in a GitHub repository.
5. Decide and disclose the **Temple Building course price**, which has not been set. Create the corresponding course plan and price in Memberstack; copy the **Memberstack** `prc_...` ID, *not* a Stripe `price_...` ID.
6. Create a separate `$4.99/week` recurring **Surrender Companion** paid plan and price in Memberstack; copy its `prc_...` ID.
7. Update **only public identifiers** in `academy-membership-config.js`:
   - `memberstackAppId` = Memberstack app ID
   - `coursePriceId` = Memberstack course price ID
   - `companionPriceId` = Memberstack weekly Companion price ID
8. Test, in Test Mode, account creation, login, logout, recovery, both checkouts, subscription management, failed payments, cancelation, and return URLs.
9. In Memberstack configure redirects and gated content. For **private reflections, payment status, or personally sensitive information**, use backend/hosted storage and real authorization—not public GitHub Pages HTML or only front-end hiding.
10. Implement and test course completion and explicit **post-course renewal opt-in**. Do not claim this automation is operational until real records, billing webhooks and user consent are in place. Ensure cancellation and refund policies are disclosed before going live.
11. Only then enable Live Mode and real enrollment.

## Important pricing and privacy decisions
- Course enrollment price is intentionally **not set**.
- Companion subscription is **$4.99 per week**, separate and optional.
- No automatic indefinite post-course renewal is to be assumed without consent.
- Existing course reflections are browser-local and should not be silently migrated or uploaded.
- The current companion email/text/WhatsApp channels are not yet subscription-gated.
- Students should be clearly told what hours, response times, and scope personal support includes.
- Verify the published GitHub Pages URL before advertising enrollment.

## Official documentation
- Plain HTML setup: https://docs.memberstack.com/hc/en-us/articles/11217223809819-Using-Memberstack-on-a-Plain-HTML-Site-No-npm-or-Build-Step
- Paid plan price IDs: https://docs.memberstack.com/hc/en-us/articles/17265502821275-How-to-find-Plan-IDs-and-Price-IDs
- Memberstack pricing: https://www.memberstack.com/pricing
- Stripe payment links (alternative if using Stripe alone): https://stripe.com/payments/payment-links

Do not insert fake App IDs or secret test credentials into public HTML.
