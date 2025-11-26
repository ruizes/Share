-- 创建聊天会话表
CREATE TABLE IF NOT EXISTS chat_session (
  session_id INT(11) NOT NULL AUTO_INCREMENT,
  user1_id INT(11) NOT NULL,
  user2_id INT(11) NOT NULL,
  create_time TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (session_id),
  UNIQUE KEY unique_session (user1_id, user2_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 创建聊天消息表
CREATE TABLE IF NOT EXISTS chat_message (
  message_id INT(11) NOT NULL AUTO_INCREMENT,
  session_id INT(11) NOT NULL,
  sender_id INT(11) NOT NULL,
  content TEXT NOT NULL,
  send_time TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  is_read TINYINT(4) NOT NULL DEFAULT 0,
  PRIMARY KEY (message_id),
  FOREIGN KEY (session_id) REFERENCES chat_session(session_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 为文章表添加付费相关字段
ALTER TABLE article_message 
ADD COLUMN is_paid TINYINT(4) NOT NULL DEFAULT 0,
ADD COLUMN price DECIMAL(10,2) DEFAULT 0.00;