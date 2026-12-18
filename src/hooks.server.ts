import type { Handle } from "@sveltejs/kit";
import { getSession } from "#lib/server/auth.js";

export const handle: Handle = async ({ event, resolve }) => {
    const token = event.cookies.get("session");

    event.locals.user = token ? await getSession(token) : null;

    return resolve(event);
};