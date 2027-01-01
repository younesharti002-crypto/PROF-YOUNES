# PROF YOUNES — Migration and execution plan

## Source baseline
- Master repository: younesharti002-crypto/PROF-HARTI
- Intermediate adaptation branch: `PROF-HARTI:prof-younes/adaptation-v1`
- Destination repository: `younesharti002-crypto/PROF-YOUNES` (`main`)
- Starting point: current main at ed1ee2a233553dfa54363e50765ecdadce6af825
- The starter ZIP contains specifications and a repository pointer, not the complete source tree.
- The PROF HARTI main branch and production deployment must remain unchanged.

## Confirmed product scope
- Brand: PROF YOUNES.
- Grades: 1AC, 2AC and 3AC.
- Subjects: all school subjects, to be configured against the approved Moroccan curriculum.
- Learning paths: ordinary schools and Écoles Pionnières.
- Languages: Arabic (RTL) and French (LTR).
- Official social references were supplied by the project owner.
- Do not invent prices, biography, qualifications, testimonials or student results.

## Phase 1 — identity and public experience
- [x] Create an isolated development branch from current main.
- [x] Add a dedicated teacher identity and social configuration.
- [x] Replace public Arabic/French copy with PROF YOUNES positioning.
- [x] Present the two learning paths separately on the public landing page.
- [x] Update PWA manifest and package name.
- [x] Use a temporary brand placeholder until approved PROF YOUNES artwork is available.
- [x] Run CI, typecheck, lint and production build (latest CI: success).

## Phase 2 — academic model
The schema now has a dedicated curriculum-path enum used by student profiles and groups; courses use a nullable path where null explicitly means shared.

Required design:
- [x] Add a curriculum-path enum with stable keys `ORDINARY` and `PIONEER`.
- [x] Associate each student profile and group with an explicit path.
- [x] Associate courses with `ORDINARY`, `PIONEER`, or `SHARED` (database `NULL`).
- [x] Preserve `stream` for genuine streams/branches; do not overload it with school-system labels.
- [x] Update admin management, student profile creation, course authoring, student courses, live, assessment, progress and direct lesson access with server-side path checks.
- [x] Add regression tests for cross-path group isolation.
- [ ] Generate and apply the curriculum-path database migration to the separate PROF YOUNES database.

## Phase 3 — academic catalog and content
- Confirm official subjects for 1AC, 2AC and 3AC separately for both paths.
- Add subject/grade/path relationships where a subject is not offered in every scope.
- Import only reviewed course structures and resources.
- Do not populate unverified textbook chapters or lesson content.

## Phase 4 — identity and accounts
- Configure a separate PROF YOUNES admin and teacher account using deployment environment variables.
- Do not reuse PROF HARTI passwords, sessions, phone numbers or database.
- Confirm the student enrollment and subscription model before production.

## Phase 5 — release
- Provision a separate PostgreSQL database and separate Vercel project/domain.
- Verify environment variables and secrets are independent.
- Run auth, subscription, academic, content-access, assessment, typecheck, lint and build checks.
- Check Arabic RTL, French LTR, mobile breakpoints and all external social links.
- Confirm no PROF HARTI identifiers remain on PROF YOUNES public surfaces.


## Current implementation notes

- The public site and primary student/admin/teacher surfaces now use PROF YOUNES naming.
- Student-generated codes use the YOUNES prefix.
- Student credential messages use the active deployment origin instead of the PROF HARTI domain.
- The inherited portrait extraction prebuild hook has been removed; no PROF HARTI portrait is reused.
- Curriculum-path schema and server-side separation are implemented and the latest GitHub CI passed.
- The database migration is not yet applied because no PROF YOUNES production database has been connected.


## Latest validation notes

- Latest CI run `53162110028` completed successfully on commit `fe135dca1c9a90afcfcd5a914be8897ef990a6cb`: regression tests, TypeScript, ESLint and production build all passed.
- Drizzle config reads `DATABASE_URL` from the environment and includes core, content and assessment schemas.
- No production database has been connected, no migration has been applied to a live database, and no Vercel deployment has been created.
