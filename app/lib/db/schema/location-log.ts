//import { int, real, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { pgTable, serial, text, real, integer, timestamp, bigint } from "drizzle-orm/pg-core";
import { z } from "zod";
import { location } from './location'
import { user } from "./auth";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { DescriptionSchema, LatSchema, LongSchema, NameSchema } from "../../zod-schemas";
import { locationLogImage, type SelectLocationLogImage } from "./location-log-image";

// export const locationLog = sqliteTable("locationLog", {
//   id: int().primaryKey({ autoIncrement: true }),
//   name: text().notNull(),
//   description: text(),
//   startedAt: int().notNull(),
//   endedAt: int().notNull(),
//   lat: real().notNull(),
//   long: real().notNull(),
//   locationId: int().notNull().references(() => location.id, { onDelete: "cascade" }),
//   userId: int().notNull().references(() => user.id, { onDelete: "cascade" }),
//   createdAt: int().notNull().$default(() => Date.now()),
//   updatedAt: int().notNull().$default(() => Date.now()).$onUpdate(() => Date.now()),
// });

export const locationLog = pgTable("locationLog", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  startedAt: bigint("started_at", { mode: "number" }).notNull(),
  endedAt: bigint("ended_at", { mode: "number" }).notNull(),
  lat: real("lat").notNull(),
  long: real("long").notNull(),
  locationId: integer("location_id").notNull().references(() => location.id, { onDelete: 'cascade' }),
  userId: integer("user_id").notNull().references(() => user.id, { onDelete: 'cascade' }),
  createdAt: bigint("created_at", { mode: "number" }).notNull().$default(() => Date.now()),
  updatedAt: bigint("updated_at", { mode: "number" }).notNull().$default(() => Date.now()).$onUpdate(() => Date.now()),
});

export const locationLogRelations = relations(locationLog, ({ one, many }) => ({
  location: one(location, {
    fields: [locationLog.locationId],
    references: [location.id],
  }),
  images: many(locationLogImage)
}))

export const InsertLocationLog = createInsertSchema(locationLog, {
  name: NameSchema,
  description: DescriptionSchema,
  lat: LatSchema,
  long: LongSchema,
}).omit({
  id: true,
  userId: true,
  locationId: true,
  createdAt: true,
  updatedAt: true,
}).superRefine((values, context) => {
  if(values.startedAt > values.endedAt || values.endedAt < values.startedAt){
    context.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Start Date must be before End Date",
      path: ['startedAt']
    })
    context.addIssue({
      code: z.ZodIssueCode.custom,
      message: "End Date must be after Start Date",
      path: ['endedAt']
    })
  }
})

export type InsertLocationLog = z.infer<typeof InsertLocationLog>
export type SelectLocationLog = typeof locationLog.$inferSelect
export type SelectLocationLogWithImages = SelectLocationLog & {
  images: SelectLocationLogImage[];
}