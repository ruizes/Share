package work.huangxin.share.model;

import lombok.Data;

import javax.persistence.Column;
import javax.persistence.Id;
import javax.persistence.Table;
import java.util.Date;
import java.util.List;

@Data
@Table(name = "`article_message`")
public class ArticleMessage {
    @Id
    @Column(name = "`article_id`")
    private Integer articleId;

    @Column(name = "`article_content`")
    private String articleContent;

    @Column(name = "`user_id`")
    private Integer userId;

    @Column(name = "`theme_id`")
    private Integer themeId;

    @Column(name = "`create_time`")
    private Date createTime;

    @Column(name = "`is_paid`")
    private Boolean isPaid;

    @Column(name = "`price`")
    private Double price;

    private UserMessage userMessage;

    private ThemeMessage themeMessage;

    private List<CommentMessage> commentMessages;

    // 非数据库字段，用于前端显示当前用户是否已购买
    private Boolean isPurchased;

}