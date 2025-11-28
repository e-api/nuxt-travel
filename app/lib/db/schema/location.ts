//import { int, real, sqliteTable, text, unique } from "drizzle-orm/sqlite-core";
import { pgTable, serial, text, real, integer, timestamp, unique, bigint } from "drizzle-orm/pg-core";
import { user } from "./auth";
import { createInsertSchema } from 'drizzle-zod';
import type { z } from "zod";
import { relations } from "drizzle-orm";
import { locationLog, type SelectLocationLog } from "./location-log";
import { DescriptionSchema, LatSchema, LongSchema, NameSchema } from "../../zod-schemas";

// export const location = sqliteTable("location", {
//   id: int().primaryKey({ autoIncrement: true }),
//   name: text().notNull(),
//   slug: text().notNull().unique(),
//   description: text(),
//   lat: real().notNull(),
//   long: real().notNull(),
//   userId: int().notNull().references(() => user.id, { onDelete: "cascade" }),
//   createdAt: int().notNull().$default(() => Date.now()),
//   updatedAt: int().notNull().$default(() => Date.now()).$onUpdate(() => Date.now()),
// }, t => [
//   unique().on(t.name, t.userId),
// ]);

export const location = pgTable("location", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  lat: real("lat").notNull(),
  long: real("long").notNull(),
  userId: integer("user_id").notNull().references(() => user.id, { onDelete: 'cascade' }),
  createdAt: bigint("created_at", { mode: "number" }).notNull().$default(() => Date.now()),
  updatedAt: bigint("updated_at", { mode: "number" }).notNull().$default(() => Date.now()).$onUpdate(() => Date.now()),
}, t => [
  unique().on(t.name, t.userId),
]);

export const locationRelations = relations(location, ({ many }) => ({
  locationLogs: many(locationLog)
}))

export const InsertLocation = createInsertSchema(location, {
  name: NameSchema,
  description: DescriptionSchema,
  lat: LatSchema,
  long: LongSchema,
}).omit({
  id: true,
  slug: true,
  userId: true,
  createdAt: true,
  updatedAt: true,
})

export type InsertLocation = z.infer<typeof InsertLocation>
export type SelectLocation = typeof location.$inferSelect
export type SelectLocationWithLogs = SelectLocation & {
  locationLogs: SelectLocationLog[]
}