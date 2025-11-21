package work.huangxin.share.service;

import work.huangxin.share.model.PaymentOrder;
import java.util.Map;

public interface PaymentService {

    // 创建支付订单
    PaymentOrder createPaymentOrder(Integer userId, Integer articleId);

    // 生成微信支付参数
    Map<String, String> generateWxPayParams(String orderId);

    // 处理微信支付回调
    String handleWxPayCallback(Map<String, String> params);

    // 查询订单状态
    PaymentOrder queryOrderStatus(String orderId);

    // 检查用户是否已购买文章
    boolean checkUserPurchase(Integer userId, Integer articleId);
}
