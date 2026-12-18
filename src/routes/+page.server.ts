import { db } from "#lib/server/db/index.js";
import { posts, users } from "#lib/server/db/schema.js";
import { desc, eq } from "drizzle-orm";
import { fail, redirect } from "@sveltejs/kit";
import { deleteSession } from "#lib/server/auth.js";
import type { Actions, PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals }) => {
    const feed = await db
        .select({
            id: posts.id,
            content: posts.content,
            createdAt: posts.createdAt,
            username: users.username
        })
        .from(posts)
        .innerJoin(users, eq(posts.userId, users.id))
        .orderBy(desc(posts.createdAt));

    return {
        posts: feed,
        user: locals.user
            ? { id: locals.user.id, username: locals.user.username }
            : null
    };
};

export const actions: Actions = {
    createPost: async ({ request, locals }) => {
        if (!locals.user) {
            return fail(401, { error: "You must log in first." });
        }

        const form = await request.formData();
        const content = form.get("content");

        if (typeof content !== "string" || !content.trim()) {
            return fail(400, { error: "Post cannot be empty." });
        }

        if (content.length > 5000) {
            return fail(400, { error: "Post is too long." });
        }

        await db.insert(posts).values({
            userId: locals.user.id,
            content: content.trim()
        });

        return { success: true };
    },

    logout: async ({ cookies }) => {
        const token = cookies.get("session");

        if (token) {
            await deleteSession(token);
        }

        cookies.delete("session", { path: "/" });

        redirect(303, "/login");
    }
};