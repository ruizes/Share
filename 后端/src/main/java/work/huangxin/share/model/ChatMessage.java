package work.huangxin.share.model;

import lombok.Data;

import javax.persistence.Column;
import javax.persistence.Id;
import javax.persistence.Table;
import java.util.Date;

@Data
@Table(name = "`chat_message`")
public class ChatMessage {
    @Id
    @Column(name = "`message_id`")
    private Integer messageId;

    @Column(name = "`sender_id`")
    private Integer senderId;

    @Column(name = "`receiver_id`")
    private Integer receiverId;

    @Column(name = "`content`")
    private String content;

    @Column(name = "`send_time`")
    private Date sendTime;

    @Column(name = "`is_read`")
    private Boolean isRead;

    private UserMessage sender;

    private UserMessage receiver;

}