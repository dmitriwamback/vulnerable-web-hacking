declare global {
    namespace App {
        interface Locals {
            user: {
                id: number;
                username: string;
                email: string;
                passwordHash: string;
                bio: string | null;
                createdAt: Date;
            } | null;
        }
    }
}

export {};