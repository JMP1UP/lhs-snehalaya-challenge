# 25Thirty 365 — school-wide book launch

Updated: 16 October 2026. Owner: John Partridge. Classification: production release to verified school accounts.

## Current publication

- Public address: `https://365.25thirty.school` (Vercel fallback: `https://25thirty-365.vercel.app`).
- Host: separate Vercel project `25thirty-365` (`prj_YXRk7mn2TC6sPgv5iPYx1pTEsyJq`).
- Release source: production branch `master`. Vercel publishes the current build at the custom address above.
- Suite: `https://25thirty.school/#365`, with a working preview link.
- Custom address: `365.25thirty.school`, live with HTTPS.

The LHS 365 programme home is the default route, with the graphic reading theme at #/reading. Desktop and 390px mobile checks confirm the one-step finished-book flow; three successive books produced three spines, 982 pages and three completions. Hosted lint, 48 tests and production build passed.

## Book launch — 16 October 2026

The homepage's coming-soon badge and staff-testing link are replaced by a single student-and-staff book-challenge link in the hero and main navigation. The school-account sign-in copy is general. The API retains its fail-closed `staff` default; production must explicitly set `READING_ACCESS_MODE=all` and redeploy so verified Leicester High pupils and staff can log reading. Teacher and admin reports remain separately permissioned. Do not announce launch until a real pupil account can sign in, add a fictional test book, remove it, and the admin report reconciles the change.

The live Veracross preview on 16 October returned 267 usable accounts (195 pupils, 72 staff) and 31 skipped records, including 29 pupil records with missing school email or recognised year. The additive admin update raised the roster from 262 to 271 records without deleting anyone or changing the community reading total. Four prior records are absent from the current usable source and remain in the roster pending human reconciliation; additive sync is not proof that all active records are current. The 29 pupil records need school-data review; they are not an access gate in `all` mode. No complete replacement was performed. Recheck source counts and form-group participation after corrections.

## Open Day closeout — 27 September 2026

`#/open-day` now shows a public thank-you to the students rather than prompting for sign-in and a role reveal. The navigation and page title reflect the post-event state. Role assignments remain in the private roster; no roster data is changed or exposed by the thank-you page. Desktop and 390px phone layouts were checked locally; reading lint, 58 tests and the production build passed.

## Staff book pilot — 28 September 2026

The homepage keeps the Autumn pupil challenge marked coming soon and offers a separate staff-testing link to `#/reading`. The API defaults to staff-only personal reading and family actions: an active rostered staff account or a reading admin is required after school Microsoft authentication. The current roster has 70 active staff records. An unauthorised pupil or unrostered account cannot use the bookshelf by guessing the route. Public aggregate totals and private teacher/admin reports retain their existing access rules. `READING_ACCESS_MODE=all` is reserved for a deliberate later pupil launch; it is not configured in production. No database migration or roster change is needed. Local reading lint, 59 tests and build passed.

## Completed checks

- New frontend lint, 33 reading/catalogue/tower/admin/API tests and Vite build pass locally and on Vercel.
- Public preview returns HTTP 200 and `X-Robots-Tag: noindex, nofollow`.
- The disabled-live preview bundle contains the static archive and fictional admin data; Firebase client auth is excluded by the preview build flag. The new server endpoint is deployed but disabled.
- Independent implementation review found two issues; static history and separate Vercel hosting corrected both. One verification review passed.
- Original Firebase site, authentication and pupil records were not changed. No migration or live-data writes occurred. Fictional session entries from localhost do not transfer to the hosted origin.

## Domain configuration

Cloudflare DNS was configured and verified on 12 September 2026:

| Field | Value |
| --- | --- |
| Type | A |
| Name | `365` |
| Target | `76.76.21.21` |
| Proxy | DNS only (off) |
| TTL | Auto |

The record is DNS-only. Cloudflare authoritative DNS and `1.1.1.1` returned the expected address, Vercel accepted the domain, a certificate was issued, and the custom HTTPS homepage returned HTTP 200 with the expected security headers. Nameservers, the root domain and all other product records were left unchanged.

## Rollback and future changes

Immediate staff-pilot rollback: the previous production deployment `dpl_BwwtFTW2XMcSRdaoQYhH7kLSkKYt` (`25thirty-365-m5rfoxlo8-john-s-projects7.vercel.app`); the original steps site remains the historical fallback. To withdraw this pilot, remove its suite link and unpublish/disable only the new Vercel project. Do not deploy the root Firebase configuration: `.firebaserc` still names the original steps project.

Future Vercel deployments use `vercel.json` to run reading lint, tests and build. Keep `.vercel` and `.env.local` ignored. The shared reading API and Microsoft login are enabled for a controlled school pilot. The roster is an auditing and grouping tool rather than a sign-in gate; see reading-admin.md for the remaining operational checks.

Book search now falls back to Open Library when Google Books fails. Live Dune lookup and editable estimated pages verified; the former live-search blocker is resolved via fallback. Google itself still returns quota exhaustion.

## Admin preview release

`#/admin` now has a clearly labelled fictional dashboard. Desktop browser checks verified separate ten-row rankings, combined filters, empty search results and no overflow. Reading regression: a fictional 100-page book starting at page 20 contributed exactly 80 pages and one finished book; focus moved to Finished books. 33 tests, scoped lint, preview build and live-mode compilation passed. Independent review and correction verification passed. No claim is made for live sign-in or school records; mobile visual verification of the new dashboard is still pending.

The server allowlist contains the two requested admin accounts. Live flags and service credentials remain absent. Hosted API check returns JSON 503 with private/no-store headers, as intended while disabled. Vercel Node 24 with NODE_OPTIONS=--experimental-require-module resolves the Firebase dependency loading failure caught in the first hosted smoke check. Latest validated deployment is listed above; do not roll back to the intermediate 4y5caA86inKmdJDqMmcoQgGw29bg deployment with that runtime failure.

House leaderboard visual correction: rank/name alignment, consistent report heading sizes, slim styled purple bars and clearer reader statistics. Desktop screenshot verified; scoped lint, all 33 tests and production build pass. This remains a fictional-data external preview.

## Launch-ready fictional preview — 12 September 2026

The public experience now includes the LHS 365/Snehalaya story, verified historical Steps result, current reading-project status, graphic-novel reading interface, screenshot-ready community tower, aggregate teacher form view, and administrator participation/roster tools. Browser journeys covered visitor, keen reader, quick logger, teacher and administrator personas at phone width. Progress survived reload; two consecutive additive roster imports preserved earlier entries. The dependency lock was refreshed without a major application migration and `npm audit --omit=dev` reports zero known vulnerabilities. All 40 focused tests, reading lint and the production build pass locally and in Vercel. Public smoke checks returned HTTP 200 with `X-Robots-Tag: noindex, nofollow`; `/api/reading` returned the expected private JSON 503 while live mode is disabled. No browser-console errors were reported.

## Controlled live school pilot — 12 September 2026

Production deployment `dpl_7dm9mkAkGtYVyLqQPuSrKDzF547T` enables Microsoft school login and the private reading API. Any verified `@leicesterhigh.co.uk` Microsoft account may log reading; admin reporting remains separately allowlisted and staff form reporting remains roster-role controlled. Unmatched school logins are highlighted privately for reconciliation, and their pages count in the community tower without changing roster/form/house denominators. The anonymous API returns 401 and anonymous direct Firestore REST access returns 403. All 41 focused tests, scoped lint and the production build pass locally and in Vercel. Real-account completion, external-account rejection, sign-out, multi-device save and restore checks remain open in reading-admin.md.

Final gate deployment `dpl_CKSa85mThnbRvTCpuAABJSbzepFK` adds the anonymous aggregate-only `summary` resource used by the public homepage. Production smoke checks returned `{pages:0, participants:0, finished:0}` with an edge-cache hit on repeat, while the personal `me` resource remained 401 without a session. HSTS, frame denial and browser permissions restrictions are active. All 42 focused tests, whole-project lint, production build and dependency audit pass.

## Finished-book and family pilot — 14 September 2026

Production deployment `dpl_3ZeeSuc9kfSjQTRkDRWifib4X8Q1` makes finished-book logging the default, keeps every registered title visible in the tower, and adds private shared family readers linked by a sibling code. Family activity contributes to the whole-community total without entering roster-error lists or exposing names publicly. The administrator now has a preview-first Veracross roster control; client ID, route and scopes are configured in Vercel, while the client secret remains to be supplied before the connector can be live-verified. All 48 tests, whole-project lint and production build passed locally and in Vercel. The live signed-out entrance rendered correctly; real signed-in family and roster-provider checks remain operational actions.

Production deployment `dpl_HwrSCCh4o6WZfoyMoviXjD92Hti8` adds one consistent “Where we are now” hierarchy: personal, optional family and whole-school totals after sign-in, plus the same whole-school language on the homepage. The live homepage reconciled to 607 pages, 3 cm, one participating reader and one finished book. All 49 tests, lint and production build passed locally and in Vercel.


## Sign-in diagnostics — 10 November 2026

Production presentation/error-handling correction: the sign-in screen now maps Firebase failure codes to actionable messages and shows only allowlisted error identifiers and numeric AADSTS references. Raw provider messages, account details and credentials are never displayed. Try again now starts sign-in when the client is ready, instead of only reloading the session watcher. Authentication providers and access rules are unchanged.

Read-only live checks confirmed that 365.25thirty.school is in Firebase authorised domains and its sign-in popup reaches Microsoft. John reports failure after choosing his account; the completed school-account exchange remains unverified. The diagnostic update is not proof of a repaired Microsoft connection. Next step: retry with the school account and use the displayed reference to isolate the provider failure.

Validation: 62 tests, full ESLint and production build passed before publication; tests cover useful error guidance, standard provider references and exclusion of private error data.

## 7 December 2026 — Celebration release

Production, read-only feature; no migration or live record changes. Prior source revision 647ba75 is the rollback baseline. New public celebration-summary returns only three numeric aggregates. Named celebration endpoint verifies school authentication and active staff/admin access before reading books; private/no-store responses. Existing authentication is unchanged. Independent access/calculation review found no blocker; 67 unit/API tests, full lint, scoped lint and build pass. Fictional browser checks cover 320/375/768/1440px and automated WCAG AA checks; no real staff sign-in has been exercised for this new page.

### Celebration visual/access correction — 7 December 2026

Previous source 80fd778. UI-only production release; no API, permission or record changes. Compact SchoolAccess is used only in celebration; it avoids the oversized below-fold sign-in card and automatic top jump. Panel opening scrolls/focuses the relevant region. Staff sign-in, pupil denial/account-switch and failed award request/retry tested with mocked browser identity; anonymous live prompt checked after deployment. No actual new Microsoft sign-in claimed. Graphic design uses SVG scaled by existing tower estimate, not a measured edition thickness. Mobile/desktop visual checks and WCAG scans passed; 67 tests, lint and production build passed. Independent compact-auth review correction (missing denied-state sign-out) verified.

### Reading design refresh — 7 December 2026
Production release, UI only. Rollback source: dbea010. No migrations, permission changes or live record writes. Logging retains its existing repository and API contracts. The new page styles are scoped to the reading page. Local browser checks covered adding, updating and finishing fictional books, title focus, landmark selection and mobile overflow/accessibility; signed-in family views used a mock account rather than a real Microsoft session. Full lint, 67 tests and build passed. Production deployment uses the existing Vercel project and environment.

### Challenge collection design — 7 December 2026
Production UI release; rollback source 568e064. Uses the existing public celebration-summary endpoint for aggregate pages and finished books; no new personal data, permissions, mutations or migration. Reading remains accessible if the summary request fails. Four-width browser layout/accessibility and navigation checks passed, including the summary failure fallback. Full lint, 67 tests and build passed.

### Teacher/admin dashboard design — 7 December 2026
Production presentation-only release; rollback source aba1234. No API, access, calculation, import or export logic changed. School summary markup is now grouped into three tiles. Horizontal report tables are keyboard focusable. Fictional admin/teacher browser checks at four widths covered filters, search, layout and accessibility; all 67 unit/API tests, lint and build passed. No real roster imports or school data writes were used during verification.

### Final cross-page mobile polish — 7 December 2026
Production CSS-only release; rollback source 5e10b0f. Cross-page verification covered 320, 375, 768 and 1440px browser viewports, fictional reading/teacher/admin workflows, mocked celebration authorisation/failure cases and live anonymous API protection. Minimum mobile navigation target height is now 44px; celebration CTA uses the shared purple. All 67 tests, lint, build and relevant Axe checks passed. No data mutations or access changes. Physical devices and a fresh real Microsoft login were not exercised.
