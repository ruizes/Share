package work.huangxin.share.model;

import lombok.Data;
import tk.mybatis.mapper.annotation.KeySql;

import javax.persistence.Column;
import javax.persistence.Id;
import javax.persistence.Table;
import java.util.Date;

@Data
@Table(name = "chat_session")
public class ChatSession {

    @Id
    @KeySql(useGeneratedKeys = true)
    private Integer sessionId;

    @Column(name = "user1_id")
    private Integer user1Id;

    @Column(name = "user2_id")
    private Integer user2Id;

    @Column(name = "create_time")
    private Date createTime;

}
