package work.huangxin.share.mapper;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import tk.mybatis.mapper.common.BaseMapper;
import work.huangxin.share.model.PaymentOrder;

@Mapper
public interface PaymentOrderMapper extends BaseMapper<PaymentOrder> {

    // 根据订单号查询订单
    PaymentOrder getOrderByOrderId(@Param("orderId") String orderId);

    // 根据微信订单号查询订单
    PaymentOrder getOrderByWxOrderId(@Param("wxOrderId") String wxOrderId);

    // 查询用户是否已购买文章
    Integer checkUserPurchase(@Param("userId") Integer userId, @Param("articleId") Integer articleId);
}
