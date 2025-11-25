package work.huangxin.share.model;

import lombok.Data;

import javax.persistence.Column;
import javax.persistence.Id;
import javax.persistence.Table;
import java.util.Date;

@Data
@Table(name = "`purchase_record`")
public class PurchaseRecord {
    @Id
    @Column(name = "`record_id`")
    private Integer recordId;

    @Column(name = "`user_id`")
    private Integer userId;

    @Column(name = "`article_id`")
    private Integer articleId;

    @Column(name = "`purchase_time`")
    private Date purchaseTime;

    @Column(name = "`amount`")
    private Double amount;

    @Column(name = "`transaction_id`")
    private String transactionId;

    private UserMessage userMessage;

    private ArticleMessage articleMessage;

}