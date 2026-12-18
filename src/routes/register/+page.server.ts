import { fail, redirect } from "@sveltejs/kit";
import { createUser, createSession } from "#lib/server/auth.js";
import type { Actions } from "./$types";

export const actions: Actions = {
    default: async ({ request, cookies }) => {
        const form = await request.formData();

        const username = form.get("username");
        const email = form.get("email");
        const password = form.get("password");

        if (
            typeof username !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string"
        ) {
            return fail(400, { error: "Invalid input." });
        }

        const cleanUsername = username.trim().toLowerCase();
        const cleanEmail = email.trim().toLowerCase();

        if (!/^[a-z0-9_]{3,24}$/.test(cleanUsername)) {
            return fail(400, { error: "Invalid username." });
        }

        if (cleanEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
            return fail(400, { error: "Invalid email." });
        }

        if (password.length < 12 || password.length > 128) {
            return fail(400, { error: "Password must be 12–128 characters." });
        }

        try {
            const user = await createUser(cleanUsername, cleanEmail, password);
            const session = await createSession(user.id);

            cookies.set("session", session.token, {
                path: "/",
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                expires: session.expiresAt
            });
        } catch {
            return fail(409, {
                error: "Username or email already exists."
            });
        }

        redirect(303, "/");
    }
};