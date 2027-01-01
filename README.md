# PROF YOUNES Academy

**PROF YOUNES Academy** is a bilingual Arabic/French educational platform for Moroccan middle-school students in **1AC, 2AC and 3AC**.

This is the independent PROF YOUNES repository. It reuses selected platform modules from the PROF HARTI codebase; the original PROF HARTI repository and its production branch remain untouched.

## Target learning paths

- Enseignement ordinaire / المدرسة العادية
- Écoles Pionnières / مدارس الريادة

The platform must keep these paths separate in student profiles, course publishing and content access. The existing `stream` field remains reserved for genuine streams/branches and must not be reused as a curriculum path.

## Current adaptation

- Arabic/French public copy and identity updated to PROF YOUNES.
- Public landing page now presents both learning paths and 1AC–3AC.
- Official social links are maintained in `src/config/teacher.ts`.
- A temporary PROF YOUNES icon/wordmark is provided; the approved teacher portrait should replace the placeholder when supplied.
- Student authentication, roles, subscriptions, content workflow, lives, assessments and progress have been imported. The current code passes the GitHub CI checks; a separate database and production deployment are still pending.

## Technical stack

- Next.js 16 / React 19 / TypeScript
- Tailwind CSS
- PostgreSQL / Drizzle ORM
- Node.js 24
- Vercel-compatible deployment

## Current implementation status

The public identity and the reusable application core are in place. The separate curriculum-path field is implemented for students, groups and courses. Student course, live, assessment, progress and direct-lesson access are filtered server-side by ORDINARY/PIONEER; a null course path is shared between both. Do not enrol real students or publish paid course content until the database migration has been applied and access has been validated against the new database.

## Academic path implementation

- Student profiles and groups require an explicit path: `ORDINARY` or `PIONEER`.
- Courses require `ORDINARY`, `PIONEER`, or `SHARED` (stored as `NULL`).
- Group names are unique within the academic year, level, stream and curriculum path.
- Student-facing APIs and direct lesson routes check path server-side. Shared courses are intentionally visible in both paths.

## Critical separation rules

1. Do not change the original PROF HARTI production branch or deployment.
2. Deploy PROF YOUNES with its own repository, environment variables, database, authentication secret, storage and domain.
3. Keep the implemented curriculum-path model with stable keys `ORDINARY` and `PIONEER`; generate and apply its database migration before deployment.
4. Associate students, courses, lives/replays and assessments with the appropriate academic scope.
5. Enforce path and subscription checks server-side; frontend hiding is not authorization.
6. Preserve authentication, subscription entitlement, content publishing and server-side grading protections.
7. Do not seed invented course content, student records, prices, credentials or teacher qualifications.
8. Do not deploy until the separate database and all environment variables have been verified.

## Quality gates

```bash
npm ci
npm run test:qa
npm run typecheck
npm run lint
npm run build
```

See `docs/PROF-YOUNES-MIGRATION-PLAN.md` for the staged implementation plan and `docs/DEPLOYMENT-CHECKLIST.md` for Neon/Vercel setup.
