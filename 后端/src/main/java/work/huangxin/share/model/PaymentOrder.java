package work.huangxin.share.model;

import lombok.Data;

import javax.persistence.Column;
import javax.persistence.Id;
import javax.persistence.Table;
import java.math.BigDecimal;
import java.util.Date;

@Data
@Table(name = "`payment_order`")
public class PaymentOrder {
    @Id
    @Column(name = "`order_id`")
    private String orderId;

    @Column(name = "`user_id`")
    private Integer userId;

    @Column(name = "`article_id`")
    private Integer articleId;

    @Column(name = "`order_amount`")
    private BigDecimal orderAmount;

    @Column(name = "`order_status`")
    private String orderStatus;

    @Column(name = "`create_time`")
    private Date createTime;

    @Column(name = "`pay_time`")
    private Date payTime;

    @Column(name = "`transaction_id`")
    private String transactionId;

    @Column(name = "`wx_order_id`")
    private String wxOrderId;

    // 关联文章信息
    private ArticleMessage articleMessage;

    // 关联用户信息
    private UserMessage userMessage;
}
