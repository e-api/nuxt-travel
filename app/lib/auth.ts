import { betterAuth, type User } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { createAuthMiddleware } from 'better-auth/plugins';
import  db  from "./db/index"; // your drizzle instance
import env from "./env";
 
export type UserWithId = Omit<User, "id"> & {
    id: number
}

export const auth = betterAuth({
    hooks: {
        after: createAuthMiddleware(async (ctx) => {
            if(ctx.path === "/get-session"){
                if(!ctx.context.session){
                    return ctx.json({
                        session: null,
                        user: null,
                    })
                }
                return ctx.json(ctx.context.session)
            }
        })
    },
    database: drizzleAdapter(db, {
        provider: "pg", //"pg" or "mysql", "sqlite"
    }),
    advanced: {
        database: {
            generateId: false, // Use this instead of advanced.generateId
        },
    },
    socialProviders: {
        github: {
            clientId: env.GITHUB_CLIENT_ID, 
            clientSecret: env.GITHUB_CLIENT_SECRET, 
        }, 
    }, 
});