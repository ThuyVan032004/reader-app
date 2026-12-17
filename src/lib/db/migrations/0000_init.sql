CREATE TABLE `User` (
	`id` text PRIMARY KEY NOT NULL,
	`username` text NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`device_id` text NOT NULL,
	`revision` integer DEFAULT 0 NOT NULL,
	`sync_state` text DEFAULT 'synced' NOT NULL,
	CONSTRAINT "user_sync_state_check" CHECK("User"."sync_state" in ('synced', 'dirty', 'conflict'))
);
--> statement-breakpoint
CREATE INDEX `user_dirty_lookup` ON `User` (`sync_state`) WHERE sync_state <> 'synced';--> statement-breakpoint
CREATE INDEX `user_revision_lookup` ON `User` (`revision`);--> statement-breakpoint
CREATE TABLE `UserSetting` (
	`user_id` text PRIMARY KEY NOT NULL,
	`daily_goal_minutes` integer NOT NULL,
	`timezone` text NOT NULL,
	`reader_font_size` integer NOT NULL,
	`reader_line_height` real NOT NULL,
	`reader_font` text NOT NULL,
	`reader_theme` text NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`device_id` text NOT NULL,
	`revision` integer DEFAULT 0 NOT NULL,
	`sync_state` text DEFAULT 'synced' NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `User`(`id`) ON UPDATE no action ON DELETE no action,
	CONSTRAINT "user_setting_sync_state_check" CHECK("UserSetting"."sync_state" in ('synced', 'dirty', 'conflict'))
);
--> statement-breakpoint
CREATE INDEX `user_setting_dirty_lookup` ON `UserSetting` (`sync_state`) WHERE sync_state <> 'synced';--> statement-breakpoint
CREATE INDEX `user_setting_revision_lookup` ON `UserSetting` (`revision`);--> statement-breakpoint
CREATE TABLE `Achievement` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`category` text NOT NULL,
	`threshold` integer NOT NULL,
	`version` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `Guardian` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`ability` text NOT NULL,
	`devotion` text NOT NULL,
	`effect` text NOT NULL,
	`sort_order` integer NOT NULL,
	`version` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `User_Achievement` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`achievement_id` text NOT NULL,
	`unlocked_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`device_id` text NOT NULL,
	`revision` integer DEFAULT 0 NOT NULL,
	`sync_state` text DEFAULT 'synced' NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `User`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`achievement_id`) REFERENCES `Achievement`(`id`) ON UPDATE no action ON DELETE no action,
	CONSTRAINT "user_achievement_sync_state_check" CHECK("User_Achievement"."sync_state" in ('synced', 'dirty', 'conflict'))
);
--> statement-breakpoint
CREATE INDEX `user_achievement_dirty_lookup` ON `User_Achievement` (`sync_state`) WHERE sync_state <> 'synced';--> statement-breakpoint
CREATE INDEX `user_achievement_revision_lookup` ON `User_Achievement` (`revision`);--> statement-breakpoint
CREATE UNIQUE INDEX `user_achievement_user_achievement_unique` ON `User_Achievement` (`user_id`,`achievement_id`);--> statement-breakpoint
CREATE TABLE `User_Guardian` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`guardian_id` text NOT NULL,
	`unlocked_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`device_id` text NOT NULL,
	`revision` integer DEFAULT 0 NOT NULL,
	`sync_state` text DEFAULT 'synced' NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `User`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`guardian_id`) REFERENCES `Guardian`(`id`) ON UPDATE no action ON DELETE no action,
	CONSTRAINT "user_guardian_sync_state_check" CHECK("User_Guardian"."sync_state" in ('synced', 'dirty', 'conflict'))
);
--> statement-breakpoint
CREATE INDEX `user_guardian_dirty_lookup` ON `User_Guardian` (`sync_state`) WHERE sync_state <> 'synced';--> statement-breakpoint
CREATE INDEX `user_guardian_revision_lookup` ON `User_Guardian` (`revision`);--> statement-breakpoint
CREATE UNIQUE INDEX `user_guardian_user_guardian_unique` ON `User_Guardian` (`user_id`,`guardian_id`);--> statement-breakpoint
CREATE TABLE `Bookmark` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`book_id` text NOT NULL,
	`locator` text,
	`page_index` integer,
	`percent` real NOT NULL,
	`chapter_title` text,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`device_id` text NOT NULL,
	`revision` integer DEFAULT 0 NOT NULL,
	`sync_state` text DEFAULT 'synced' NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `User`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`book_id`) REFERENCES `Book`(`id`) ON UPDATE no action ON DELETE no action,
	CONSTRAINT "bookmark_position_check" CHECK(("Bookmark"."locator" is null) <> ("Bookmark"."page_index" is null)),
	CONSTRAINT "bookmark_sync_state_check" CHECK("Bookmark"."sync_state" in ('synced', 'dirty', 'conflict'))
);
--> statement-breakpoint
CREATE INDEX `bookmark_user_book_lookup` ON `Bookmark` (`user_id`,`book_id`) WHERE deleted_at is null;--> statement-breakpoint
CREATE INDEX `bookmark_dirty_lookup` ON `Bookmark` (`sync_state`) WHERE sync_state <> 'synced';--> statement-breakpoint
CREATE INDEX `bookmark_revision_lookup` ON `Bookmark` (`revision`);--> statement-breakpoint
CREATE TABLE `Highlight` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`book_id` text NOT NULL,
	`cfi` text,
	`page_index` integer,
	`start_offset` integer,
	`end_offset` integer,
	`quote` text NOT NULL,
	`context_before` text NOT NULL,
	`context_after` text NOT NULL,
	`color` text NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`device_id` text NOT NULL,
	`revision` integer DEFAULT 0 NOT NULL,
	`sync_state` text DEFAULT 'synced' NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `User`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`book_id`) REFERENCES `Book`(`id`) ON UPDATE no action ON DELETE no action,
	CONSTRAINT "highlight_position_check" CHECK(("Highlight"."cfi" is not null and "Highlight"."page_index" is null and "Highlight"."start_offset" is null and "Highlight"."end_offset" is null)
        or ("Highlight"."cfi" is null and "Highlight"."page_index" is not null and "Highlight"."start_offset" is not null and "Highlight"."end_offset" is not null and "Highlight"."start_offset" < "Highlight"."end_offset")),
	CONSTRAINT "highlight_sync_state_check" CHECK("Highlight"."sync_state" in ('synced', 'dirty', 'conflict'))
);
--> statement-breakpoint
CREATE INDEX `highlight_position_lookup` ON `Highlight` (`user_id`,`book_id`,`page_index`,`start_offset`) WHERE deleted_at is null;--> statement-breakpoint
CREATE INDEX `highlight_dirty_lookup` ON `Highlight` (`sync_state`) WHERE sync_state <> 'synced';--> statement-breakpoint
CREATE INDEX `highlight_revision_lookup` ON `Highlight` (`revision`);--> statement-breakpoint
CREATE TABLE `Note` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`book_id` text NOT NULL,
	`highlight_id` text,
	`locator` text,
	`page_index` integer,
	`content` text NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`device_id` text NOT NULL,
	`revision` integer DEFAULT 0 NOT NULL,
	`sync_state` text DEFAULT 'synced' NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `User`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`book_id`) REFERENCES `Book`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`highlight_id`) REFERENCES `Highlight`(`id`) ON UPDATE no action ON DELETE no action,
	CONSTRAINT "note_anchor_check" CHECK(("Note"."highlight_id" is not null) + ("Note"."locator" is not null) + ("Note"."page_index" is not null) = 1),
	CONSTRAINT "note_sync_state_check" CHECK("Note"."sync_state" in ('synced', 'dirty', 'conflict'))
);
--> statement-breakpoint
CREATE INDEX `note_highlight_lookup` ON `Note` (`highlight_id`);--> statement-breakpoint
CREATE INDEX `note_user_book_lookup` ON `Note` (`user_id`,`book_id`) WHERE deleted_at is null;--> statement-breakpoint
CREATE INDEX `note_dirty_lookup` ON `Note` (`sync_state`) WHERE sync_state <> 'synced';--> statement-breakpoint
CREATE INDEX `note_revision_lookup` ON `Note` (`revision`);--> statement-breakpoint
CREATE TABLE `ReadingProgress` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`book_id` text NOT NULL,
	`locator` text,
	`page_index` integer,
	`percent` real NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`device_id` text NOT NULL,
	`revision` integer DEFAULT 0 NOT NULL,
	`sync_state` text DEFAULT 'synced' NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `User`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`book_id`) REFERENCES `Book`(`id`) ON UPDATE no action ON DELETE no action,
	CONSTRAINT "reading_progress_position_check" CHECK(("ReadingProgress"."locator" is null) <> ("ReadingProgress"."page_index" is null)),
	CONSTRAINT "reading_progress_sync_state_check" CHECK("ReadingProgress"."sync_state" in ('synced', 'dirty', 'conflict'))
);
--> statement-breakpoint
CREATE INDEX `reading_progress_dirty_lookup` ON `ReadingProgress` (`sync_state`) WHERE sync_state <> 'synced';--> statement-breakpoint
CREATE INDEX `reading_progress_revision_lookup` ON `ReadingProgress` (`revision`);--> statement-breakpoint
CREATE UNIQUE INDEX `reading_progress_user_book_unique` ON `ReadingProgress` (`user_id`,`book_id`);--> statement-breakpoint
CREATE TABLE `ReadingSession` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`book_id` text NOT NULL,
	`started_at` integer NOT NULL,
	`ended_at` integer NOT NULL,
	`duration_seconds` integer NOT NULL,
	`timezone_offset_minutes` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`device_id` text NOT NULL,
	`revision` integer DEFAULT 0 NOT NULL,
	`sync_state` text DEFAULT 'synced' NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `User`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`book_id`) REFERENCES `Book`(`id`) ON UPDATE no action ON DELETE no action,
	CONSTRAINT "reading_session_sync_state_check" CHECK("ReadingSession"."sync_state" in ('synced', 'dirty', 'conflict'))
);
--> statement-breakpoint
CREATE INDEX `reading_session_user_started_at_lookup` ON `ReadingSession` (`user_id`,`started_at`);--> statement-breakpoint
CREATE INDEX `reading_session_dirty_lookup` ON `ReadingSession` (`sync_state`) WHERE sync_state <> 'synced';--> statement-breakpoint
CREATE INDEX `reading_session_revision_lookup` ON `ReadingSession` (`revision`);--> statement-breakpoint
CREATE TABLE `StreakShieldGrant` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`grant_type` text NOT NULL,
	`amount` integer NOT NULL,
	`granted_at` integer NOT NULL,
	`guardian_id` text,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`device_id` text NOT NULL,
	`revision` integer DEFAULT 0 NOT NULL,
	`sync_state` text DEFAULT 'synced' NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `User`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`guardian_id`) REFERENCES `Guardian`(`id`) ON UPDATE no action ON DELETE no action,
	CONSTRAINT "streak_shield_grant_sync_state_check" CHECK("StreakShieldGrant"."sync_state" in ('synced', 'dirty', 'conflict'))
);
--> statement-breakpoint
CREATE INDEX `streak_shield_grant_dirty_lookup` ON `StreakShieldGrant` (`sync_state`) WHERE sync_state <> 'synced';--> statement-breakpoint
CREATE INDEX `streak_shield_grant_revision_lookup` ON `StreakShieldGrant` (`revision`);--> statement-breakpoint
CREATE TABLE `StreakShieldUsage` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`shield_date` text NOT NULL,
	`used_at` integer NOT NULL,
	`source` text NOT NULL,
	`guardian_id` text,
	`refill_days` integer NOT NULL,
	`refill_reduction` real NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`device_id` text NOT NULL,
	`revision` integer DEFAULT 0 NOT NULL,
	`sync_state` text DEFAULT 'synced' NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `User`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`guardian_id`) REFERENCES `Guardian`(`id`) ON UPDATE no action ON DELETE no action,
	CONSTRAINT "streak_shield_usage_source_check" CHECK("StreakShieldUsage"."source" in ('auto', 'guardian')),
	CONSTRAINT "streak_shield_usage_sync_state_check" CHECK("StreakShieldUsage"."sync_state" in ('synced', 'dirty', 'conflict'))
);
--> statement-breakpoint
CREATE INDEX `streak_shield_usage_dirty_lookup` ON `StreakShieldUsage` (`sync_state`) WHERE sync_state <> 'synced';--> statement-breakpoint
CREATE INDEX `streak_shield_usage_revision_lookup` ON `StreakShieldUsage` (`revision`);--> statement-breakpoint
CREATE TABLE `Book` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`title` text NOT NULL,
	`author` text NOT NULL,
	`format` text NOT NULL,
	`content_type` text NOT NULL,
	`status` text NOT NULL,
	`cover_theme` text NOT NULL,
	`source_type` text NOT NULL,
	`file_hash` text NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`device_id` text NOT NULL,
	`revision` integer DEFAULT 0 NOT NULL,
	`sync_state` text DEFAULT 'synced' NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `User`(`id`) ON UPDATE no action ON DELETE no action,
	CONSTRAINT "book_format_check" CHECK("Book"."format" in ('epub', 'pdf')),
	CONSTRAINT "book_content_type_check" CHECK("Book"."content_type" in ('text', 'image')),
	CONSTRAINT "book_status_check" CHECK("Book"."status" in ('unread', 'reading', 'finished')),
	CONSTRAINT "book_source_type_check" CHECK("Book"."source_type" in ('device', 'drive')),
	CONSTRAINT "book_sync_state_check" CHECK("Book"."sync_state" in ('synced', 'dirty', 'conflict'))
);
--> statement-breakpoint
CREATE UNIQUE INDEX `book_user_file_hash_unique` ON `Book` (`user_id`,`file_hash`) WHERE deleted_at is null;--> statement-breakpoint
CREATE INDEX `book_dirty_lookup` ON `Book` (`sync_state`) WHERE sync_state <> 'synced';--> statement-breakpoint
CREATE INDEX `book_revision_lookup` ON `Book` (`revision`);--> statement-breakpoint
CREATE TABLE `BookLocal` (
	`book_id` text PRIMARY KEY NOT NULL,
	`file_path` text NOT NULL,
	`cover_path` text NOT NULL,
	`file_size` integer NOT NULL,
	`index_status` text NOT NULL,
	`page_count` integer,
	`downloaded_at` integer,
	FOREIGN KEY (`book_id`) REFERENCES `Book`(`id`) ON UPDATE no action ON DELETE no action,
	CONSTRAINT "book_local_index_status_check" CHECK("BookLocal"."index_status" in ('pending', 'indexing', 'ready', 'failed'))
);
--> statement-breakpoint
CREATE TABLE `SyncOutbox` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`entity` text NOT NULL,
	`entity_id` text NOT NULL,
	`operation` text NOT NULL,
	`payload_json` text NOT NULL,
	`created_at` integer NOT NULL,
	`retry_count` integer NOT NULL,
	CONSTRAINT "sync_outbox_operation_check" CHECK("SyncOutbox"."operation" in ('create', 'update', 'delete'))
);
--> statement-breakpoint
CREATE INDEX `sync_outbox_order_lookup` ON `SyncOutbox` (`id`);--> statement-breakpoint
CREATE TABLE `SyncState` (
	`entity` text PRIMARY KEY NOT NULL,
	`last_revision` integer NOT NULL,
	`last_synced_at` integer NOT NULL
);
