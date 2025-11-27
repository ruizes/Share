package work.huangxin.share.model;

import lombok.Data;
import tk.mybatis.mapper.annotation.KeySql;

import javax.persistence.Column;
import javax.persistence.Id;
import javax.persistence.Table;
import java.util.Date;

@Data
@Table(name = "chat_message")
public class ChatMessage {

    @Id
    @KeySql(useGeneratedKeys = true)
    private Integer messageId;

    @Column(name = "session_id")
    private Integer sessionId;

    @Column(name = "sender_id")
    private Integer senderId;

    private String content;

    @Column(name = "send_time")
    private Date sendTime;

    @Column(name = "is_read")
    private Integer isRead;

}
