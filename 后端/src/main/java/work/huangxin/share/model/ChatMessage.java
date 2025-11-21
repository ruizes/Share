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

    @Column(name = "`message_content`")
    private String messageContent;

    @Column(name = "`message_type`")
    private String messageType;

    @Column(name = "`send_time`")
    private Date sendTime;

    @Column(name = "`read_status`")
    private Byte readStatus;

    // 关联发送者信息
    private UserMessage sender;

    // 关联接收者信息
    private UserMessage receiver;
}
