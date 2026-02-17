"use server";

import { clearToken } from "./auth.action";

export default async function logoutAction(): Promise<{ success: boolean }> {
    try {
        await clearToken();
        return { success: true };
    } catch (error) {
        return { success: false };
    }
}
