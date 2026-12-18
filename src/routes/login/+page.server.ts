import { fail, redirect } from "@sveltejs/kit";
import { verifyUser, createSession } from "#lib/server/auth.js";
import type { Actions } from "./$types";

export const actions: Actions = {
    default: async ({ request, cookies }) => {
        const form = await request.formData();

        const username = form.get("username");
        const password = form.get("password");

        if (
            typeof username !== "string" ||
            typeof password !== "string"
        ) {
            return fail(400, { error: "Invalid credentials." });
        }

        const user = await verifyUser(username.trim().toLowerCase(), password);

        if (!user) {
            return fail(401, { error: "Incorrect username or password." });
        }

        const session = await createSession(user.id);

        cookies.set("session", session.token, {
            path: "/",
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            expires: session.expiresAt
        });

        redirect(303, "/");
    }
};