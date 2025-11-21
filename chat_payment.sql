-- 创建聊天消息表
CREATE TABLE `chat_message` (
  `message_id` int(11) NOT NULL AUTO_INCREMENT,
  `sender_id` int(11) NOT NULL,
  `receiver_id` int(11) NOT NULL,
  `message_content` text NOT NULL,
  `message_type` varchar(20) NOT NULL DEFAULT 'text',
  `send_time` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `read_status` tinyint(4) NOT NULL DEFAULT '0',
  PRIMARY KEY (`message_id`),
  KEY `sender_id` (`sender_id`),
  KEY `receiver_id` (`receiver_id`),
  CONSTRAINT `chat_message_ibfk_1` FOREIGN KEY (`sender_id`) REFERENCES `user_message` (`user_id`),
  CONSTRAINT `chat_message_ibfk_2` FOREIGN KEY (`receiver_id`) REFERENCES `user_message` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 创建支付订单表
CREATE TABLE `payment_order` (
  `order_id` varchar(32) NOT NULL,
  `user_id` int(11) NOT NULL,
  `article_id` int(11) NOT NULL,
  `order_amount` decimal(10,2) NOT NULL,
  `order_status` varchar(20) NOT NULL DEFAULT 'CREATED',
  `create_time` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `pay_time` timestamp NULL DEFAULT NULL,
  `transaction_id` varchar(64) DEFAULT NULL,
  `wx_order_id` varchar(64) DEFAULT NULL,
  PRIMARY KEY (`order_id`),
  KEY `user_id` (`user_id`),
  KEY `article_id` (`article_id`),
  CONSTRAINT `payment_order_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `user_message` (`user_id`),
  CONSTRAINT `payment_order_ibfk_2` FOREIGN KEY (`article_id`) REFERENCES `article_message` (`article_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 修改文章表，添加付费相关字段
ALTER TABLE `article_message` ADD COLUMN `is_paid` tinyint(4) NOT NULL DEFAULT '0' AFTER `create_time`;
ALTER TABLE `article_message` ADD COLUMN `pay_amount` decimal(10,2) DEFAULT NULL AFTER `is_paid`;
ALTER TABLE `article_message` ADD COLUMN `pay_description` varchar(255) DEFAULT NULL AFTER `pay_amount`;

-- 添加索引
CREATE INDEX `idx_chat_message_sender_receiver` ON `chat_message` (`sender_id`, `receiver_id`);
CREATE INDEX `idx_chat_message_receiver_read` ON `chat_message` (`receiver_id`, `read_status`);
CREATE INDEX `idx_payment_order_user_article` ON `payment_order` (`user_id`, `article_id`);
CREATE INDEX `idx_payment_order_status` ON `payment_order` (`order_status`);
