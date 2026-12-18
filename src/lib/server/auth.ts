import { randomBytes, createHash } from "node:crypto";
import { db } from "#lib/server/db/index.js";
import { sessions, users } from "#lib/server/db/schema.js";
import { eq, lt } from "drizzle-orm";
import argon2 from "argon2";

const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000;

function hashToken(token: string) {
    return createHash("sha256").update(token).digest("hex");
}

export async function createUser(username: string, email: string, password: string) {
    const passwordHash = await argon2.hash(password, {
        type: argon2.argon2id
    });

    const result = await db.insert(users).values({
        username,
        email,
        passwordHash
    }).returning({ id: users.id });

    return result[0];
}

export async function verifyUser(username: string, password: string) {
    const user = await db.select()
        .from(users)
        .where(eq(users.username, username))
        .get();

    if (!user) return null;

    const valid = await argon2.verify(user.passwordHash, password);

    return valid ? user : null;
}

export async function createSession(userId: number) {
    const token = randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + SESSION_DURATION);

    await db.insert(sessions).values({
        userId,
        tokenHash: hashToken(token),
        expiresAt
    });

    return { token, expiresAt };
}

export async function getSession(token: string) {
    const tokenHash = hashToken(token);

    const result = await db.select({
        session: sessions,
        user: users
    })
        .from(sessions)
        .innerJoin(users, eq(sessions.userId, users.id))
        .where(eq(sessions.tokenHash, tokenHash))
        .get();

    if (!result || result.session.expiresAt < new Date()) {
        if (result) {
            await db.delete(sessions)
                .where(eq(sessions.id, result.session.id));
        }

        return null;
    }

    return result.user;
}

export async function deleteSession(token: string) {
    await db.delete(sessions)
        .where(eq(sessions.tokenHash, hashToken(token)));
}