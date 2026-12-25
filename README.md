# PayDose — Developer handoff v1

**Date:** 14 December 2026  
**Source of truth:** [Approved PayDose Figma page](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=28-212)  
**Scope:** Mobile UI/UX design reference, prototype graph, design tokens, implementation requirements and export-ready assets. This is not production financial software or a security certification.

## 1. Start here

1. Use the approved Experimental Gen Z page, not the older V1/V2 exploration pages.
2. Import `design-tokens.json` or adapt `design-tokens.css` to your chosen native/web styling system. Set up the theme provider and shared components before implementing feature screens.
3. Build a five-tab authenticated app shell and separate focused onboarding and transaction flows.
4. Build the screens against synthetic fixtures first. Never connect mock balances or success buttons to live payments.
5. Establish the actual authentication, licensed financial partner, settlement/ledger, identity verification and compliance requirements before activating financial operations.
6. Use `QA-checklist.md` to verify the implementation on devices and `asset-manifest.json` for the precise Figma sources of graphics.

No codebase was available for inspection. This handoff does not prescribe React Native, Flutter, Expo, Supabase, a bank, or any other service; choose and map the interfaces once the stack is known.

## 2. Approved product behavior

PayDose protects transport budgets and releases a scheduled daily allowance into an available wallet. The design is transport-only, not a savings/investment product or a general-purpose peer-to-peer wallet.

- One user can hold an available balance and a protected reserve. Total balance is their sum; internal moves must not inflate it.
- A transport plan specifies name, daily round-trip fare, commuting days, start/end dates or payday, release time, release frequency (every travel day, or once a week) and unused-dose preference.
- Plan funding moves available money into the protected reserve only after review and authorization; insufficient funds do not create a partially funded plan unless the product explicitly introduces such a state.
- On scheduled commuting days, the planned dose is released to the available wallet. With weekly release, the fare for the rest of the week (Monday to Sunday) is released on the week's first travel day, so the user can withdraw once a week; unused fare then returns at 11:59 PM on the week's last travel day, and days in a released week can no longer be skipped. The user can withdraw the available balance to their own verified bank account. Releases are not direct bank transfers.
- Unused-dose preferences are keep available or return to reserve. The exact cut-off, matching of funds, timezone behavior, changes to schedules, leftover treatment at plan completion and exceptional access rules need an approved backend policy. Do not invent them from the UI.
- Strict reserve protection is intentional. Any exceptional access requires a documented, approved policy; the protected reserve must not become freely withdrawable just because a front-end control exists.
- Withdrawals must go to the user's own verified bank account. Treat names and account details in screenshots as demo data.
- An identity/funding provider is not selected. Verification states and assigned accounts are illustrative, not a claim that a bank or KYC service is connected.
- Fee policy (agreed 18 December 2026): 1.5% of each plan and top-up, added on top, charged from the first day and shown before the user agrees. Adding money and withdrawing are free.

### Reference fixture (not real money)

An example 24-commuting-day plan at ₦2,000/day requires ₦48,000. Six days used, one day released and 17 future days protected gives a future protected reserve of ₦34,000. In the established-user dashboard fixture, available ₦4,000 + protected ₦34,000 = total ₦38,000. A confirmed withdrawal of ₦2,000 with an illustrative zero fee reduces available to ₦2,000 and total to ₦36,000; protected remains ₦34,000. A pending withdrawal is not a successful payment. Test each independent fixture with coherent dates, balances and transaction references; never reuse those fixed screenshot values as business logic.

## 3. Screen and flow mapping

| Module | Light reference | Dark reference / notes |
|---|---|---|
| Launch | [Splash](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=83-1358) → [Welcome](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=28-216) | Shared branded launch |
| Onboarding | [Fare First](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-314), [Dose by Dose](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-350), [Move Easy](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-412) | Shared onboarding |
| Authentication | [Registration](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-450), [Login](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-712), [Recovery](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-740) | Shared authentication |
| Home | [Home](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=28-262) | [Dark](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=91-2113) |
| Plans | [Plans](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-382) → [Create](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-473) | [Dark](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=91-2257) |
| Wallet | [Wallet](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=28-386) | [Dark](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=91-2381) |
| Activity | [Activity](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-730) | [Dark](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=91-2460) |
| Profile | [Profile](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-982) | [Dark](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=91-2581) |
| New account | [Dashboard](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1203) → [Verification](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1303) → [Funding details](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1466) | [Empty wallet](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=91-4235) |
| Withdrawal | [Amount](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-558) → [Review](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1077) → provider result | [Success](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=93-8430) |
| Settings | [Appearance](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1248) | [Dark](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=91-2697) |
| Security | [Account access](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1703) | [Dark](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=93-10450) |
| Support | [Help centre](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1412) | [Dark](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=91-4059) |

Use the Figma prototype as a visual map, not a state machine. In the implemented app, route guards must derive from actual account and service states. Separate guest, unverified, verified-unfunded and funded sessions. Preserve the original design on the main page and do not route to the older visual explorations.

## 4. UI implementation standards

### Themes and typography

Use the new `PayDose v1 / Semantic` collection for light and dark mode. The visual reference is the actual approved screens; some existing screens still have direct paint overrides or legacy styles. The versioned tokens define the target reusable foundation, not an assertion that every old layer is bound to them. Theme setting should be persisted; consider a system-follow option only after product approval. Never use dark-mode text colours on bright branded panels without checking contrast. Keep stable white-on-blue, dark-on-orange and dark-on-lime pairings. Use fixed deep red for warning icons with white glyphs.

The approved fonts are Barlow Condensed Black (poster headlines), Bricolage Grotesque ExtraBold (headings), Inter Regular/Semi Bold (body/labels), and Space Grotesk Bold (balances). Font files are not bundled. Obtain the fonts through their official distribution and review applicable font licenses before packaging.

### Components

[Figma component review](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=126-4124)

- Button: primary, accent, secondary, disabled, destructive. Full-width primary height 56; focused forms only. Compact contextual action height 44. Ensure loading and pressed states are implemented; prevent duplicate submission.
- Five-tab navigation: Home, Plans, Wallet, Activity, Profile. Equal-width items; selected state clear without depending solely on colour. Native safe-area insets replace drawn status/home indicators.
- Field: default, focused, error and disabled. Add explicit validation messages, keyboard types, accessibility labels and appropriate input handling in code.
- Status panel: success, pending, error. Show semantic status in text and icon; do not convey meaning through colour alone.
- Additional shared code components: BalanceHero, MoneyCard, TransportCoverageGrid, ListRow, NotificationRow, ReceiptSummary, EmptyState, FormShell, StatusPanel, AppHeader, BottomNav, ContextAction. Reuse the existing 21 SVG icons and adapt their stroke colour for the theme.
- Decorative patterns belong inside selected cards or header areas; never add back the floating line-art scenes in blank space. Human artwork only on welcome and three onboarding screens.
- Do not compete with bottom navigation. Put Done, Save, Top up, New plan and Mark all read in the header; place other contextual actions beside their content. Redundant Back buttons are unnecessary when the destination is already available by back or tab.

### Responsive layouts

[Six responsive reference layouts](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=129-4242) at 360×800 and 430×932; original baseline 390×844. These are examples, not a fully responsive rebuild of 296 screens.

- Target 320–480 logical-pixel phone widths in implementation. Use 16–24px adaptive horizontal padding, no fixed screen-height assumption, and flexible card widths. The 320px width is a proposed QA target, not yet verified in Figma.
- Keep the five-tab bar anchored to the safe-area bottom; content scrolls above it. Focused workflows use a keyboard-aware footer and no persistent tab bar. On compact home layouts, the next-release row may initially be below the fold.
- The reference navigation area is 90px including a drawn home indicator. In native code use the actual device safe-area and an appropriate tab-content height instead of adding the fake indicator.
- Keep text at semantic font sizes, honor dynamic text/font scale, permit wrapping, and never shrink financial amounts to an unreadably small size. Use a currency formatter and test large values and long names.
- Provide at least 44×44 logical-pixel interactive areas; use a larger native minimum where applicable. The Figma frame audit enlarged 12 homepage shortcut frames and 10 filter/quick-amount groups. Text-only actions, screen-reader announcements, focus order and platform accessibility still need device testing.
- The scroll samples are not connected to the production prototype graph. They demonstrate layout only; scroll physics, keyboard and device behavior must be verified in the implemented application.

### Motion

Splash prototype ~1.9s; onboarding slide 280ms; balance visibility 220ms Smart Animate; theme transition 250ms dissolve. Use reduced-motion preferences and avoid delaying access merely to play animation. Prototype timing is illustrative; no native animation JSON or video included.

## 5. Proposed backend/domain interfaces (subject to architecture review)

Keep all financial and identity decisions server-authoritative. Design fixture screens should be usable with a mock data adapter; never ship a client-only wallet ledger.

| Domain | Core records and state |
|---|---|
| Account | User ID, verified contact, account/identity state, preferences, consent version |
| Funding account | Partner reference, masked display, provisioning state, account ownership |
| Wallet | Available/protected/total amounts derived from authoritative ledger; integer minor units |
| Transport plan | User, fare amount, schedule/timezone, date bounds, unused-dose policy, status, version |
| Scheduled release | Plan/date unique identity, scheduled and actual release time, amount, posting status |
| Ledger | Immutable entries, transaction/reference IDs, source/destination, currency, amount, status; auditable reconciliation |
| Bank destination | Verified ownership reference, masked account info, bank identifier, active/revoked state |
| Withdrawal | Request ID, idempotency reference, amount, quoted fee, destination, provider reference, authoritative status |
| Notifications | Event reference, category, read state, delivery preferences |
| Support | Request ID, category, masked related transaction reference, status |
| Security | Session/credential services, trusted-device records, security notices and approved restrictions; never store secrets in UI state or logs |

Conceptual service contracts: `getAccountStatus`, `getWalletSummary`, `getFundingAccount`, `createPlanQuote`, `activatePlan`, `topUpPlan`, `getCoverage`, `listVerifiedAccounts`, `requestWithdrawal`, `getTransaction`, `listActivity`, `getPreferences`, `updatePreferences`, `getSecurityStatus`, `startApprovedRecovery`, `listNotifications`, `createSupportRequest`. These names are proposed interfaces, not existing APIs. Use the actual partner contract, server-side authorization, verified webhook processing and reconciliation. Do not mark a transfer confirmed because the user clicks a button or because a request timed out.

### Security design and implementation gate

The 16 added light/dark screens are nonfunctional service-information and handoff previews. Existing registration/login/recovery flows are illustrative. Password change/reset, transaction PIN management, biometrics, device registration/revocation, new-device authorization, security alerts, and account restrictions need real authenticated backend and OS services. Do not copy prototype-only controls into production as a security mechanism. Review threat model, sensitive data handling, access control, recovery paths, abuse prevention, audit logging, provider integration and independent security testing with a qualified engineer. User-facing error and support states should avoid exposing sensitive details.

## 6. Production assets

Use `asset-manifest.json` to find each Figma master.

- Included locally: 21 SVG UI icons (Figma-exported path geometry), transparent PayDose symbol SVG and 2× PNG, source SVG geometry and eight app-icon/favicon PNG sizes. Store 512 is rasterized from the approved 1024 geometry; 16/32/48 favicons are rasterized from the approved small master. Verify actual platform packaging requirements and adaptive-icon masks during implementation.
- [Brand export board](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=82-267) includes original iOS/store/adaptive/favicons and [full wordmark master](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=82-313).
- [Premium 3D masters](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=101-212) contain 13 original 1254×1254 PNGs; export the individual master frames. Only scenes 01–04 are active onboarding imagery. The remaining masters are retained for reference and future campaigns, not general app decoration.
- The original raster asset download was blocked in this environment. The 3D PNGs and full wordmark lockup are not bundled locally. They are available as native export masters in Figma. Do not substitute screenshots for original art.

## 7. Development sequence and launch gates

1. Repository, navigation, theme provider, typography, shared UI and fixture adapters.
2. Auth, account-state routing, provider-selection and identity/funding integration.
3. Authoritative ledger, plan scheduling/activation/release, wallet summary and reliable status reconciliation.
4. Own-account verification and withdrawal, pending/failed/reversed states, receipts and activity.
5. Settings, notifications, recovery/security and support; implement actual backend controls.
6. Automated tests, device testing, accessibility audit, user testing, financial reconciliation, security review and partner/compliance sign-off before real-money launch.

Open product decisions: payment/custody provider, applicable regulatory and legal review, revenue/fees, identity requirements, strict-access exceptions, unused-dose cut-off, refunds and end-of-cycle balances, payout limits, support service levels, account closure/privacy/retention, notification policies. Confirm them before committing production financial behavior. Final legal copy is not included.
