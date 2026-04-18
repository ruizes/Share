-- 数据库升级脚本：添加匿名功能字段
-- 执行此脚本以在现有数据库中添加匿名功能所需的字段

-- 为文章表添加匿名字段
ALTER TABLE `article_message` ADD COLUMN `is_anonymous` int(11) NOT NULL DEFAULT 0 COMMENT '是否匿名 0-否 1-是' AFTER `create_time`;

-- 为评论表添加匿名字段
ALTER TABLE `comment_message` ADD COLUMN `is_anonymous` int(11) NOT NULL DEFAULT 0 COMMENT '是否匿名 0-否 1-是' AFTER `create_time`;

-- 为回复表添加匿名字段
ALTER TABLE `replay_message` ADD COLUMN `is_anonymous` int(11) NOT NULL DEFAULT 0 COMMENT '是否匿名 0-否 1-是' AFTER `create_time`;
