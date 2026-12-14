# AminomaxPro: backend handoff

**The user interface is finished.** The designer's Figma file is NOT needed to build the backend.
Stack: Next.js 14 (App Router) + TypeScript + Tailwind. Run `npm install` then `npm run dev`.

## Where demo data lives (replace with real data)
| What | File |
|---|---|
| Products, prices, sizes | `src/data/products.ts` |
| Cart (browser storage now) | `src/components/cart/CartProvider.tsx` |
| Coupon check, US states | `src/data/cart.ts` and `src/components/cart/CartView.tsx` |
| Account: user, orders, cards, points | `src/data/account.ts` |
| COA records | `src/data/coaRecords.ts` |
| Footer / header links | `src/data/site.ts`, `src/data/footerLinks.ts` |

## What still has to be built (nothing below works yet)
1. **Accounts:** register, login, logout, forgot/reset password, Google/Microsoft sign-in, "verified institution" approval, session.
2. **Products:** database + admin so the shop is not hard-coded (currently 12 of the 54 products exist).
3. **Cart, checkout, orders:** server-side cart, real order numbers, stock check, order history, tracking.
4. **Payments:** pick a provider that accepts this business. Card fields must use the provider's hosted fields; card numbers must never reach our server.
5. **Coupons and points:** create welcome coupons, validate them, award and redeem points.
6. **Email:** welcome email, order confirmation, password reset, contact form, newsletter, stock alerts.
7. **Files:** COA PDFs (download buttons), invoice PDFs.
8. **Forms that only show a message today:** contact, protocol access request, address, account details, password change, stock watch.

## Content the client must supply
- Research Protocols and Calculator content (`src/data/protocols.ts`, `src/data/calculator.ts`, `src/lib/calculator.ts`)
- FAQ answers (`src/data/faq.ts`), product specifications, remaining product data
- Final wording for any claims (lab accreditation, institution names, customer numbers, studies)
- Payment method process, institution-type list, contact-form subject list
