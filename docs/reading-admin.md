# Reading admin: operation and release

Owner: John Partridge. Updated 28 September 2026.

## Current status

Books default to Finished it. Still reading supports approximate 10%, 25%, 50% and 75% milestones or exact pages. Estimates are labelled on book cards. Later personal and shared-family updates credit only additional pages.

Readers can remove an incorrectly logged book through a two-step inline confirmation. The server verifies personal ownership or membership of the linked family before deleting it, and the book's pages and completion are removed from aggregate totals.

The school-wide reading launch is prepared for students and staff. The homepage and navigation link to `#/reading`; the live API must have `READING_ACCESS_MODE=all` before publicising the route. Every verified Leicester High Microsoft account may log reading, including an account not yet on the roster. The roster controls participation reporting, not access. The fictional preview remains available in non-live local builds. The teacher dashboard shows aggregate school/form-group figures to rostered staff and admins; the administrator view includes private rankings, participation checks, filters, CSV export and additive roster imports.

Admin access is intended for j.partridge@leicesterhigh.co.uk and a.mcmurray@leicesterhigh.co.uk, stored only in the server environment allowlist. A complete roster has not been supplied. Non-contributors cannot be inferred from login history.

## Configuration

Server-only Vercel environment variables (never prefix with VITE_):

- `READING_LIVE_ENABLED`: enable only for the controlled internal pilot after the checks below.
- `READING_ACCESS_MODE`: defaults to `staff`; set to `all` for the school-wide launch. In staff mode, personal reading requires an active rostered staff identity or an allowlisted reading admin. Changing the mode requires a new deployment.
- `READING_ADMIN_EMAILS`: comma-separated exact authorised school addresses.
- `READING_FIREBASE_PROJECT_ID`: explicitly selected Firebase project.
- `READING_FIREBASE_SERVICE_ACCOUNT`: secret service-account JSON for that same project. Use a dedicated identity with only necessary Firestore and Firebase Auth verification/user-read permissions. Do not commit the key.
- `VERACROSS_CLIENT_ID`, `VERACROSS_CLIENT_SECRET`, `VERACROSS_SCHOOL_ROUTE`: server-only roster connector values.
- `VERACROSS_SCOPES`: `students:list staff_faculty:list`. Optional URL overrides are `VERACROSS_AUTH_URL` and `VERACROSS_API_BASE_URL`.

Public build-time configuration:

- `VITE_READING_LIVE=true` to show school sign-in instead of the session preview.
- `VITE_READING_FIREBASE_CONFIG`: JSON public Firebase web configuration, matching the server project.
- `VITE_READING_MICROSOFT_TENANT`: the school's Microsoft tenant ID.

Configure the Microsoft provider to the school tenant and authorise the deployment hostname in Firebase Auth. The client tenant parameter is not the only access-control boundary: the API verifies a Firebase ID token with revocation checks, a Microsoft sign-in provider and a Leicester High email supplied by that provider. Microsoft/Firebase does not consistently issue an `email_verified` claim for this provider, so that optional claim is not required. In `staff` mode, personal reading and family actions additionally require an active staff roster record or the server-side reading-admin allowlist; in `all` mode they accept a verified school account. Admin access still requires that allowlist, and staff aggregate access requires an active staff roster record or admin status. Verify actual tenant isolation before school-wide rollout. In live mode, missing configuration fails closed; it never falls back to local preview storage. Signing out clears the displayed report/bookshelf. Admin names and roster records are not public endpoints. The unauthenticated `summary` resource exposes only whole-school page, height, reader and finished-book totals; it is edge-cached briefly and never reads or returns the roster.

## Data and roster

Only `readingCampaigns/read-for-snehalaya-2026/**` is accessed by the new server. The original steps collections, site, auth code and rules are unchanged. The existing rules have no match for this namespace, so direct client access is denied; verify deployed rules before enabling live. Do not deploy the root Firebase configuration as part of this release.

`settings/roster` holds one versioned document: people (up to 1,000), complete flag, version, updatedAt. Each person has email, name, kind (student/staff), house, yearGroup, formGroup and active. IDs are hashes of normalised emails. Students require EYFS or Year 1–13 and retain the complete Veracross tutor-group label; a genuinely blank tutor field is shown as Unassigned instead of dropping the pupil. Staff can use house None and may have a form group. Houses: Beaumanor, Bradgate, Charnwood. Books are linked to these server-generated IDs. `members/{id}` tracks the 200-book pilot limit. `books/{id}` contains validated current/start/total pages and server-dated positive deltas. The report supports up to 10,000 books and fails visibly beyond that limit.

Admin imports JSON, CSV or TSV through Manage the school roster. Add or update is the default: matching normalised school emails are updated and omitted people remain, so later uploads can safely add new joiners. Full replacement is a separate, explicitly confirmed action. A trailing `(staff)` marker can classify an imported row, but it is stripped from the stored name and never grants access by itself. Duplicate emails and invalid fields are rejected. Stale roster versions cannot overwrite a newer import. Removing a person disables their logging but does not delete books. Unmatched books are flagged; inactive readers are excluded from active totals. Keep roster exports within approved school storage. CSV downloads contain personal data in live mode and remain the administrator's responsibility.

Start from `docs/reading-roster-template.csv`. Replace its fictional rows inside approved school storage; do not commit or email the completed roster. Upload the approved file through the private administrator interface after verified sign-in.

A new book is treated as finished and its whole page count is credited on the server-dated log. Older unfinished records remain compatible with positive page updates. A school account can start a family and share its invite link; a school sibling can sign in with their own account and join the same named readers. The code shown with the invite is a manual fallback, not a second family to add. In staff mode, only staff testers and reading admins can perform family actions; in all mode, any verified school account can. The community tower includes reading from every authorised school account and private family readers. Rankings, houses, forms and participation percentages use matched active roster members only. Family books do not appear as unmatched school accounts. The admin report highlights valid school accounts that have signed in but are not on the roster, so they can be reconciled. Form-group competition uses average pages per active student and also shows participation percentage, alongside the all-student school equivalents. Verified rostered staff can view these aggregate form figures; individual rankings, reconciliation emails and non-contributor names remain admin-only and are never published to students. Staff authority uses verified identity plus the stored roster role, not an editable login display name.

Veracross is preview-first. “Check Veracross roster” reads the current-students endpoint plus staff and presents the mapped count; the administrator must then choose the existing additive “Add or update people” action. The connector deliberately follows the current-students endpoint rather than hard-coded enrolment-status IDs, matching the established Inclusion integration. Missing identity, school-email or recognised year records are skipped and reported by name and missing field in the private admin preview. Blank tutor fields are retained as Unassigned. Students without a recognised Veracross house are imported as `None` so form-group participation can still be managed.

Open Day missions use five optional roster columns: `Open Day role`, `Open Day time`, `Open Day meeting point`, `Open Day staff lead` and `Open Day instructions`. Import them through the private administrator roster manager. Omitted assignment columns preserve a pupil's current mission during both additive and complete roster refreshes; use `CLEAR` in the role column to remove one deliberately. During the reveal phase, pupils saw only their own assignment after school Microsoft sign-in. Staff aggregate and public endpoints do not expose these fields.

The Open Day matrix import presents either Drama or Music as `Subject Helper - Drama & Music`, with `Old Drama Studio` as the meeting point. It retains the source subject's staff lead and briefing. Individual role changes belong in the private matrix and must be applied through the preview-first admin import; the matrix itself must not be committed. After Open Day, the public `#/open-day` page displays a thank-you rather than the role reveal; assignments remain stored privately in the roster.

Family groups are private to linked school accounts. The first pupil creates a group and shares its 10-character code directly with a sibling; the sibling joins the same record. Either account can add a minimal display label such as “Mum” and log books for that reader. Treat the code as private household information. There is no public household search and no parent contact data.

## One pilot checklist

- [x] Fictional reports, arithmetic, role split, roster validation, CSV escaping, and server authorization/ownership/idempotency tested locally.
- [x] Independent review completed; live privacy wording and draft-edit protection corrected and verified.
- [x] Configure matching server credentials, school Microsoft tenant/provider and authorised hostnames in the controlled production environment; live flags enabled 12 September 2026.
- [ ] Confirm direct reading Firestore reads/writes are denied for student and admin browser clients. Anonymous REST access is confirmed denied with 403; API access without sign-in returns 401.
- [ ] Verify both named admins can view reports; a normal school account and an external/other-tenant account cannot retrieve admin data. Verify revocation and sign-out. These are not established by mocked tests.
- [ ] Import an approved complete roster from school storage, or explicitly keep the partial-roster label. No pupil records have been supplied yet.
- [ ] With fictional enrolled accounts, sign in, add a book, update pages, retry a save and reconcile the report. Test a second device, account switching and failed network save.
- [ ] Record current/rollback deployment and take a restorable backup before replacing any live roster or records. Test restore in isolation if live data is at risk.
- [ ] John decides the pilot is ready after these operational checks. Corrections, retention and shared student-facing totals remain future work.

Emergency stop: set READING_LIVE_ENABLED=false to stop all API access, and deploy the preview build with VITE_READING_LIVE unset/false. Retain data; do not delete collections to roll back. Follow docs/deployment.md for the static preview rollback deployment.

Use `npm test`, `npm run lint:reading`, and `npm run build` before releasing changes. Whole-repo lint has pre-existing legacy App.jsx failures; there is no TypeScript type-check. Live API development needs a Vercel-compatible server runtime; plain Vite serves only the frontend.

Hosting pins Node 24.x. Set NODE_OPTIONS=--experimental-require-module in Vercel: Firebase Admin 14 uses a dependency that requires ESM from CommonJS. Vercel disables this interop by default; see [Vercel runtime guidance](https://vercel.com/docs/functions/runtimes/node-js/advanced-node-configuration). A hosted disabled-endpoint request must return JSON 503, not FUNCTION_INVOCATION_FAILED.

## Reading celebration

Open #/celebration or Celebrate in navigation. Whole-community totals are public and include family readers. Named provisional leaders are staff/admin only, projected on the server without emails, keys, private books or non-contributors. Awards use active roster members; unmatched readers stay in community totals but not individual awards. Days logged counts distinct dates, not claimed reading streaks. Completion awards require positive contributed pages; zero-contribution finished registrations do not win. House rates include active students/staff and require complete roster; ties compare exact fractions. Genre data, public recognition consent, family award display names and nominations are not introduced.
