CREATE TABLE `days` (
	`id` text PRIMARY KEY NOT NULL,
	`date` text(10) NOT NULL,
	`mood` text(20),
	`mood_remarks` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `questlogs` (
	`id` text PRIMARY KEY NOT NULL,
	`day_id` text,
	`quest_id` text,
	FOREIGN KEY (`day_id`) REFERENCES `days`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`quest_id`) REFERENCES `quests`(`id`) ON UPDATE no action ON DELETE no action
);
