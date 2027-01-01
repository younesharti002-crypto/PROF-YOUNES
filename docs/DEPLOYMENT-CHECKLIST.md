# PROF YOUNES — Database and deployment checklist

This checklist is for the independent `PROF-YOUNES` repository only. Do not reuse a PROF HARTI database, credentials, authentication secret, storage bucket or Vercel project.

## 1. Provision the database

1. Create a new Neon project named `prof-younes` and a dedicated production database.
2. Choose a Neon region close to the Vercel Function region to reduce latency.
3. Copy both connection strings from the Neon Console:
   - **Pooled** (hostname contains `-pooler`) for the deployed Next.js app.
   - **Direct** (hostname does not contain `-pooler`) for Drizzle migrations and schema administration.
4. Never paste either connection string into source code, an issue, a pull request, or chat.

Neon guidance: https://neon.com/docs/connect/connection-pooling

## 2. Configure Vercel

1. Create a new Vercel project by importing `younesharti002-crypto/PROF-YOUNES`.
2. Keep the framework preset as Next.js.
3. Set the Node.js version to **24.x**, matching `package.json`:
   https://vercel.com/docs/functions/runtimes/node-js/node-js-versions
4. Set the following environment variables for the intended environments:
   - `APP_URL`: the final PROF YOUNES site URL.
   - `AUTH_SECRET`: a fresh, random secret unique to this deployment.
   - `DATABASE_URL`: Neon pooled connection string.
   - `DIRECT_URL`: Neon direct connection string. Keep it out of browser/client variables.
5. Add the seed variables only when ready to create the first administrator and teacher:
   - `SEED_ADMIN_NAME`, `SEED_ADMIN_PHONE`, `SEED_ADMIN_PASSWORD`, `SEED_ADMIN_LANGUAGE`
   - `SEED_TEACHER_NAME`, `SEED_TEACHER_PHONE`, `SEED_TEACHER_PASSWORD`, `SEED_TEACHER_LANGUAGE`

Do not put secrets in `NEXT_PUBLIC_*` variables.

## 3. Apply the initial migration

The initial generated migration is committed at `drizzle/0000_initial_schema.sql` with its Drizzle snapshot and journal.

Run this from a trusted terminal with the PROF YOUNES environment variables loaded:

```bash
npm ci
npm run db:migrate
npm run seed:academic
npm run seed:core-users
```

`db:migrate`, `db:push` and `db:studio` use `DIRECT_URL`. The app runtime uses `DATABASE_URL`.

The academic seed creates only the three confirmed level records: `1AC`, `2AC`, `3AC`. It does not invent subjects or lesson content.

The user seed creates the administrator and teacher accounts from the secret environment variables. The seed script skips phone numbers that already exist; check the account before re-running with a changed password.

## 4. Verify the deployment

1. Confirm the `/api/health` endpoint returns `{ "ok": true }`.
2. Confirm Arabic routes use RTL and French routes use LTR.
3. Test new student creation for both `ORDINARY` and `PIONEER`.
4. Create the same group name in each path and confirm the records remain distinct.
5. Create a course in each path and a `SHARED` course.
6. Confirm students see only their path's published courses, lives, assessments, progress and direct lesson URLs; shared courses appear in both.
7. Confirm subscription checks still block private content when access is not active.

## 5. Release gates

- [x] Initial Drizzle migration generated and reviewed.
- [x] GitHub CI passed for the app and curriculum-path enforcement.
- [ ] Neon production database provisioned.
- [ ] Migration applied to the PROF YOUNES database.
- [ ] Admin and teacher accounts seeded securely.
- [ ] Separate Vercel project configured and deployed.
- [ ] End-to-end tests completed against the deployed database.
