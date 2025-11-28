// import { sqliteTable, text, integer, int } from "drizzle-orm/sqlite-core";

// export const user = sqliteTable("user", {
//   id: int().primaryKey({ autoIncrement: true }),
//   name: text().notNull(),
//   email: text().notNull().unique(),
//   emailVerified: integer({ mode: "boolean" })
//     .$defaultFn(() => false)
//     .notNull(),
//   image: text(),
//   createdAt: integer().notNull(),
//   updatedAt: integer().notNull(),
// });

// export const session = sqliteTable("session", {
//   id: int().primaryKey({ autoIncrement: true }),
//   expiresAt: integer().notNull(),
//   token: text().notNull().unique(),
//   createdAt: integer().notNull(),
//   updatedAt: integer().notNull(),
//   ipAddress: text(),
//   userAgent: text(),
//   userId: int()
//     .notNull()
//     .references(() => user.id, { onDelete: "cascade" }),
// });

// export const account = sqliteTable("account", {
//   id: int().primaryKey({ autoIncrement: true }),
//   accountId: text().notNull(),
//   providerId: text().notNull(),
//   userId: int()
//     .notNull()
//     .references(() => user.id, { onDelete: "cascade" }),
//   accessToken: text(),
//   refreshToken: text(),
//   idToken: text(),
//   accessTokenExpiresAt: integer(),
//   refreshTokenExpiresAt: integer(),
//   scope: text(),
//   password: text(),
//   createdAt: integer().notNull(),
//   updatedAt: integer().notNull(),
// });

// export const verification = sqliteTable("verification", {
//   id: int().primaryKey({ autoIncrement: true }),
//   identifier: text().notNull(),
//   value: text().notNull(),
//   expiresAt: integer().notNull(),
//   createdAt: integer(),
//   updatedAt: integer(),
// });

import { pgTable, text, timestamp, boolean, serial, integer } from "drizzle-orm/pg-core";

export const user = pgTable("user", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified")
    .$defaultFn(() => false)
    .notNull(),
  image: text("image"),
  createdAt: timestamp("created_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
});

export const session = pgTable("session", {
  id: serial("id").primaryKey(),
  expiresAt: timestamp("expires_at").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: integer("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

export const account = pgTable("account", {
  id: serial("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: integer("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at"),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
});

export const verification = pgTable("verification", {
  id: serial("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").$defaultFn(
    () => /* @__PURE__ */ new Date(),
  ),
  updatedAt: timestamp("updated_at").$defaultFn(
    () => /* @__PURE__ */ new Date(),
  ),
});
