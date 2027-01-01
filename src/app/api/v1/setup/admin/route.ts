import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { teacherProfiles, users } from "@/db/schema";
import { hashPassword } from "@/lib/auth/password";
import { normalizeMoroccanPhone } from "@/lib/auth/phone";
import {
  createSessionForUser,
  getSessionCookieOptions,
  SESSION_COOKIE_NAME,
} from "@/lib/auth/session";

export const dynamic = "force-dynamic";

function fail(status: number, code: string, message: string) {
  return NextResponse.json({ error: { code, message } }, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: NextRequest) {
  const expectedToken = process.env.ADMIN_BOOTSTRAP_TOKEN;
  const phone = normalizeMoroccanPhone(process.env.ADMIN_BOOTSTRAP_PHONE ?? "");
  const fullName = process.env.ADMIN_BOOTSTRAP_NAME?.trim();

  if (!expectedToken || !phone || !fullName) {
    return fail(404, "SETUP_UNAVAILABLE", "Initial setup is not available.");
  }

  let body: { token?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return fail(400, "INVALID_REQUEST", "Invalid request.");
  }

  if (typeof body.token !== "string" || typeof body.password !== "string") {
    return fail(400, "INVALID_REQUEST", "Setup token and password are required.");
  }

  const supplied = Buffer.from(body.token);
  const expected = Buffer.from(expectedToken);
  if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) {
    return fail(403, "INVALID_SETUP_TOKEN", "This setup link is invalid or expired.");
  }

  if (Buffer.byteLength(body.password, "utf8") < 12 || Buffer.byteLength(body.password, "utf8") > 1024) {
    return fail(400, "WEAK_PASSWORD", "Choose a password of at least 12 characters.");
  }

  try {
    const passwordHash = await hashPassword(body.password);
    const created = await db.transaction(async (tx) => {
      const [existing] = await tx.select({ id: users.id })
        .from(users)
        .where(eq(users.phone, phone))
        .limit(1);
      if (existing) return null;

      const [user] = await tx.insert(users).values({
        fullName,
        phone,
        passwordHash,
        role: "ADMIN",
        status: "ACTIVE",
        preferredLanguage: "ar",
      }).returning({ id: users.id });

      await tx.insert(teacherProfiles).values({ userId: user.id }).onConflictDoNothing();
      return user;
    });

    if (!created) {
      return fail(409, "ACCOUNT_ALREADY_EXISTS", "An account already exists for this phone number. Use the normal login page.");
    }

    const session = await createSessionForUser(created.id);
    const response = NextResponse.json({
      data: { created: true, redirectTo: "/ar/admin/academic" },
    }, { headers: { "Cache-Control": "no-store" } });
    response.cookies.set(SESSION_COOKIE_NAME, session.token, getSessionCookieOptions(session.expiresAt));
    return response;
  } catch (error) {
    console.error("admin.bootstrap.failed", {
      error: error instanceof Error ? error.message : "unknown_error",
    });
    return fail(500, "SETUP_FAILED", "Could not finish setup. Please try again.");
  }
}
