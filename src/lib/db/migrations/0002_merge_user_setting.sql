ALTER TABLE `User` ADD `daily_goal_minutes` integer DEFAULT 15 NOT NULL;--> statement-breakpoint
ALTER TABLE `User` ADD `weekly_goal_days` integer DEFAULT 5 NOT NULL;--> statement-breakpoint
ALTER TABLE `User` ADD `timezone` text DEFAULT 'UTC' NOT NULL;--> statement-breakpoint
ALTER TABLE `User` ADD `reader_font_size` integer DEFAULT 19 NOT NULL;--> statement-breakpoint
ALTER TABLE `User` ADD `reader_line_height` real DEFAULT 1.62 NOT NULL;--> statement-breakpoint
ALTER TABLE `User` ADD `reader_font` text DEFAULT 'serif' NOT NULL;--> statement-breakpoint
ALTER TABLE `User` ADD `reader_theme` text DEFAULT 'paper' NOT NULL;--> statement-breakpoint
UPDATE `User` SET
	`daily_goal_minutes` = s.`daily_goal_minutes`,
	`weekly_goal_days` = s.`weekly_goal_days`,
	`timezone` = s.`timezone`,
	`reader_font_size` = s.`reader_font_size`,
	`reader_line_height` = s.`reader_line_height`,
	`reader_font` = s.`reader_font`,
	`reader_theme` = s.`reader_theme`,
	`updated_at` = max(`User`.`updated_at`, s.`updated_at`),
	`sync_state` = CASE WHEN `User`.`sync_state` = 'synced' AND s.`sync_state` <> 'synced' THEN 'dirty' ELSE `User`.`sync_state` END
FROM `UserSetting` s WHERE s.`user_id` = `User`.`id`;--> statement-breakpoint
UPDATE `SyncOutbox` SET `entity` = 'User', `operation` = 'update' WHERE `entity` = 'UserSetting';--> statement-breakpoint
UPDATE `SyncOutbox` SET `payload_json` = (
	SELECT json_object(
		'id', u.`id`, 'username', u.`username`, 'createdAt', u.`created_at`,
		'dailyGoalMinutes', u.`daily_goal_minutes`, 'weeklyGoalDays', u.`weekly_goal_days`, 'timezone', u.`timezone`,
		'readerFontSize', u.`reader_font_size`, 'readerLineHeight', u.`reader_line_height`,
		'readerFont', u.`reader_font`, 'readerTheme', u.`reader_theme`,
		'updatedAt', u.`updated_at`, 'deviceId', u.`device_id`, 'syncState', u.`sync_state`, 'deletedAt', u.`deleted_at`
	) FROM `User` u WHERE u.`id` = `SyncOutbox`.`entity_id`
) WHERE `entity` = 'User' AND `entity_id` IN (SELECT `id` FROM `User`);--> statement-breakpoint
DELETE FROM `SyncState` WHERE `entity` = 'UserSetting';--> statement-breakpoint
DROP TABLE `UserSetting`;
