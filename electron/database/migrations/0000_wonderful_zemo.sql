CREATE TABLE `quests` (
	`id` text PRIMARY KEY NOT NULL,
	`stat_id` text,
	`name` text(255) NOT NULL,
	`difficulty` text(50),
	`xp_reward` integer,
	`active` integer,
	FOREIGN KEY (`stat_id`) REFERENCES `stats`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `stats` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text(255) NOT NULL,
	`abv` text(50),
	`description` text,
	`motivation_quote` text(500),
	`color` text(50)
);
