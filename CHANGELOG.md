# Changelog — LHS Snehalaya Challenge

## Where we are now — 14 September 2026

- Added an administrator-only Open Day matrix import. It turns each pupil's marked role into a private message with the matching staff lead, location and blurb, treats Geography / Business Studies as Geography, spots omitted Year 7–13 pupils, supports personal notes for known non-attenders, and stops ambiguous or unmatched rows for review.

- Added a private Open Day mission reveal built around a playful sealed envelope that opens before showing the role: students sign in to see only their own role, time, meeting point, staff lead and concise briefing. Optional assignment columns use the existing administrator roster import and survive routine roster refreshes.

- Added deliberate book removal, clearer start/join/invite family flows, six graduated landmark comparisons, an explicit total tower height and a bounded latest-eight graphic that remains clear at 200 books.

- Added optional unfinished-book logging with estimated milestones or exact page tracking; finished books remain the default. Subsequent personal and shared-family updates credit only additional pages.

- Corrected the Veracross roster mapping to include every record returned by the current-students endpoint, preserve complete tutor-group labels and retain blank tutor assignments under Unassigned.
- Made the homepage community update explicitly read “Where we are now · Whole school”.
- Added the same live hierarchy after sign-in: personal pages/books, optional family pages/books, then the whole-school tower height, pages and completed books.
- Applied successful book logs to the displayed community snapshot immediately, while the privacy-safe shared endpoint remains the source on load.
- Replaced the landing-page decorative books with a live community illustration: completed-book spines, current height flag and the next doorway landmark now reflect the real aggregate.
- Counted every registered finished title in book totals, including older zero-page entries, while keeping pages and participation based only on challenge contributions; corrected singular “book” labels.

## Finished-book, family and Veracross flow — 14 September 2026

- Simplified logging so a newly added book is finished by default and its full page count is credited immediately; legacy unfinished records remain updateable.
- Made every logged title appear in the visual tower, while height continues to use validated contributed pages.
- Added private shared family groups: one school account creates a 10-character sibling code, linked siblings share named family readers, and either can log finished books for them. Family names remain within the linked household view; family activity contributes only aggregate community totals.
- Added an administrator-only, preview-first Veracross roster check for active pupils, forms, houses and staff. Applying the result still uses the existing additive roster merge.
- Verified three successive finished-book entries at desktop and phone widths; all three spines and the 982-page total remained visible.

## Explicit teacher dashboard — 12 September 2026

- Added a distinct `#/teacher` dashboard with whole-school pages, participation, average pages per student, and form-group totals, averages and participation.
- Gave administrators access to both the aggregate teacher view and the private administrator tools; rostered teachers continue to receive aggregates only.
- Added contextual “Teacher dashboard”, “Admin dashboard” and “My reading” links to the signed-in bar.

## Signed-in flow and empty-state polish — 12 September 2026

- Removed the tiny “Saved to school” strip from the live reading workspace; the signed-in session itself now provides the necessary context.
- Replaced the short loading strip with a stable, full entrance panel and reset the page to the top when sign-in completes, reducing layout jumps and lost-position confusion.
- Made the session navigation contextual: administrators see “Admin dashboard” from reading, and “My reading” from admin.
- Moved roster upload to the top of the administrator report and opens it automatically when the roster is empty.
- Replaced the oversized zero-page celebration with an intentional “The tower starts here” state and hides meaningless empty rankings and filters until a roster exists.

## Pre-launch production review — 12 September 2026

- Replaced the public reading placeholder with a cached, privacy-safe community total: pages, estimated height, participating readers and finished books. No names, roster records or individual activity are returned.
- Moved roster loading behind authentication so anonymous requests never read the private roster.
- Added HSTS, clickjacking protection and a restrictive browser-permissions policy to production responses.
- Rechecked the visitor, reading, teacher and administrator surfaces at desktop and phone widths; the fictional add, progress, finish and reload journey reconciles to the expected total.

## Public project story and community celebration — 12 September 2026

- Reworked the pre-sign-in homepage to explain LHS 365 and its purpose within the Snehalaya partnership.
- Added a prominent current-project update that clearly labels the reading experience as a fictional-data preview and does not invent a shared total.
- Elevated the completed Steps to Snehalaya result into a community celebration with the 8,535.1 km total, 122% achievement, distance beyond target and participation figures.
- Rebalanced the bold palette so school navy provides structure, aqua identifies progress and magenta is reserved for celebration; reduced the large purple field and decorative competition.
- Reduced homepage copy and moved the fuller parent/visitor explanation into an accessible “What is LHS 365?” dialog.
- Removed repeated instructional and promotional copy across the homepage, reading logger, tower, completed challenge and admin preview; kept privacy, preview, validation and reconciliation guidance.
- Reframed the reading screen as **Pages Become Places**: inked editorial panels, flat landmark illustrations and hard print-style shadows replace the quiet library and neon-wireframe treatments.
- Added a privacy-safe, screenshot-ready community tower to the teacher report. It turns filtered pages into a visible height and pairs that with aggregate readers and completed books; individual rankings remain below the shareable summary.
- Completed first-time reader, returning quick-log, keyboard-only quick-log and teacher reporting journeys at desktop and phone widths. Fictional progress survives reloads and invalid backward page updates are rejected without changing totals.
- Added a private participation checker for staff: upload or paste JSON, CSV or TSV and compare each person with verified reading activity. The list is processed only in the current browser window, with explicit Taken part, Not yet and Check match states.
- Added a copyable, privacy-qualified AI formatting prompt and replaced the CSS giraffe symbol with a recognisable inked illustration. The admin route now inherits the same paper, ink, red, blue and yellow book-project system as the reading route.
- Made roster imports additive by default, matching on normalised school email so later new-joiner files do not remove existing members; complete replacement is now a separate confirmed action.
- Added form groups to JSON/CSV/TSV roster imports and reporting. Staff rows may be marked with a trailing `(staff)`, but access still requires a verified school account matched to a stored staff roster role.
- Added school and form-group participation percentages plus average pages per active student, with an aggregate-only form progress view for verified rostered staff.
- Added a fictional teacher/administrator role switch to the disabled-live preview so both permission-shaped interfaces can be reviewed without exposing or inventing school accounts.
- Refreshed compatible dependency resolutions to clear all reported production audit findings, declared the existing ES-module package format, and reverified 40 tests, reading lint and the production build for the launch-ready fictional preview.

## Catalogue fallback — 10 September 2026

Google Books returned HTTP 429 quota exhaustion for Dune. Added Open Library search fallback on provider failure with bounded timeout/results and sanitised metadata. Open Library work-level median page counts are explicitly approximate and editable, never claimed as edition-specific. Search privacy copy names both providers. Browser verified live Dune/Frank Herbert result and selection prefilling 607 with the estimate warning; 22 tests, reading lint and build pass. Manual fallback and stale-search protection remain intact.


## Celebrating the first adventure — 10 September 2026

Replaced the prose-only steps archive with a finish-line celebration: 8,535.1 km, 122% of the 7,000 km goal, 125 contributors and 849 activities, copied from the original App.jsx Hall of Fame. Illustrated route is explicitly non-geographical. No individual records or Firebase loads. Home recap now celebrates the result. Empty reading shelves open the first-book form immediately without autofocus, preserving quick logging and Cancel. Desktop and 390px layouts checked; first-book submission and 20-page/1-mm update work. Existing 19 tests, reading lint and build passed.


## Reading refinements — 10 September 2026

Reading polish: stronger Add a book action, compact empty state, quieter preview notice, larger landmark stage with named book spines, welcoming zero state, Days logged label, challenge-count badge and simplified footer.


## 2026-09-10 — Bright challenge branding

- Restore original Steps colours and LHS logo on a concise, illustrated challenge home.
- Give reading a distinct paper-and-books theme while preserving its logging workflow.
- Retain direct reading links and the static history route.


## 2026-09-10 — Read. Stack. Reach higher.

- Open directly into logging; move challenge history to its own view and collapse finished books.
- Replace promotional copy and milestone sidebar with a book tower and landmark targets.
- Estimate height from contributed pages, keeping saved records and actual completed-book counts separate.
- Add boundary, conversion and landmark tests; retain the fictional-session limitation.


All notable changes to LHS Snehalaya Challenge are recorded here.

## [Unreleased] - 2026-09-09

- Positioned the product as **25Thirty 365**, part of **25Thirty School**, retaining LHS 365 as the school programme and the reading theme. Documented the planned `365.25thirty.school` address.

- Added the LHS 365 programme home, featured reading challenge and challenge collection.
- Added a static steps history route, leaving original Firebase records untouched.
- Created a book-led theme and full reading design brief.
- Added session-only reading preview with catalogue search/manual fallback, starting pages, incremental updates, completion and participation milestones.
- Hardened catalogue responses, session persistence and date/numeric validation; added 16 tests.
- Added reading validation tests and installed the existing ESLint configuration's missing tooling. Full legacy lint findings remain unresolved.

## [Unreleased] - 2026-07-24

### Changed
- Aligned product design documentation (`docs/design.md`) to **25Thirty Learning** standards.
- Updated main user flows (`docs/user-flows.md`) for student challenge logging and house leaderboard monitoring.
- Updated task priorities in `TASKS.md`.

## 7 December 2026 — Reading celebration

Added #/celebration: public page/book/reader totals and illustrative shared tower; private staff/admin award leaders for student/staff pages, completed books and distinct logging days. Ties retained, active roster only; house participation requires a complete roster. No inferred genre/family awards.

### Celebration polish and award access

Illustrated page-scaled tower beside the reached landmark, confetti/ribbon and bright stat tiles. Awards now open into a compact, visible staff sign-in area; successful sign-in stays at the awards, and denied users can switch accounts.

## Reading page visual refresh — 7 December 2026
- Brought the celebration palette into the reading desk: aqua illustrated tower, colourful progress tiles and a prominent purple Add a book action.
- Gave logging more desktop width; on mobile, logging precedes the totals and tower. Add a book focuses the title field.
- Preserved book search, page calculations, family switching, authentication and storage behaviour.
- Verified add/update/finish and landmark selection at 320, 375, 768 and 1440px with fictional local data; checked signed-in family/summary layouts using a mocked account. Axe accessibility checks passed. Full lint, 67 tests and production build passed.

## Challenge collection refresh — 7 December 2026
- Matched the celebration and reading pages with aqua, pink, yellow and mint cards, purple actions and bold navy outlines.
- Reading now leads the collection with Log a book, a celebration link and the shared tower illustration using the existing public aggregate endpoint. Failed or unavailable totals retain the decorative book artwork without invented numbers.
- Kept the cookbook and completed Steps journey easy to find; clarified that donations are optional.
- Verified navigation, the About dialog, responsive layouts and accessibility at 320, 375, 768 and 1440px, plus summary failure. Full lint, 67 tests and build passed.

## Teacher and admin dashboard refresh — 7 December 2026
- Applied the shared celebration palette to dashboard headings, summary tiles, form ranks and house cards; retained restrained striped tables for readable records.
- Split the school student summary into three clearly labelled tiles, preserving the existing calculations and role boundaries.
- Added keyboard focus to horizontally scrollable report tables and visible focus styling.
- Verified both fictional dashboard roles at 320, 375, 768 and 1440px with Axe; exercised reader/house filtering and no-match search. Full lint, 67 tests and build passed. No school records changed.

## Final cross-page mobile check — 7 December 2026
- Checked challenges, reading, celebration, teacher and admin views at 320/375/768/1440px, with no horizontal page overflow and passing Axe checks.
- Confirmed book add/update/finish, family switching, navigation, About dialog, award access/error states, dashboard filters and search using fictional local data or mocked identities. Live public totals and signed-out protection were checked without changing school records.
- Standardised mobile navigation to a minimum 44px height and matched the celebration CTA to the purple reading/challenges actions.
- All 67 tests, lint and build passed. Signed-in workflows were not a real Microsoft account login or physical-device test.
