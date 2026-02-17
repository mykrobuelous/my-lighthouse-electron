import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

// Define the stats table
export const stats = sqliteTable("stats", {
	id: text("id").primaryKey(),
	name: text("name", { length: 255 }).notNull(),
	abv: text("abv", { length: 50 }),
	description: text("description"),
	motivationQuote: text("motivation_quote", { length: 500 }), // TypeScript: camelCase, DB: snake_case
	color: text("color", { length: 50 }),
});

// Define the quests table
export const quests = sqliteTable("quests", {
	id: text("id").primaryKey(),
	statID: text("stat_id").references(() => stats.id), // TypeScript: camelCase, DB: snake_case
	name: text("name", { length: 255 }).notNull(),
	difficulty: text("difficulty", { length: 50 }),
	XPReward: integer("xp_reward"), // TypeScript: camelCase, DB: snake_case
	active: integer("active", { mode: "boolean" }), // Store boolean as integer (0 or 1)
});

export const days = sqliteTable("days", {
	id: text("id").primaryKey(),
	date: text("date", { length: 10 }).notNull(),
	mood: text("mood", { length: 20 }),
	moodRemarks: text("mood_remarks").notNull(),
});

export const questLogs = sqliteTable("questlogs", {
	id: text("id").primaryKey(),
	dayID: text("day_id").references(() => days.id),
	questID: text("quest_id").references(() => quests.id),
});
