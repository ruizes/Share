package work.huangxin.share.service.impl;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import work.huangxin.share.mapper.PaymentOrderMapper;
import work.huangxin.share.model.ArticleMessage;
import work.huangxin.share.model.PaymentOrder;
import work.huangxin.share.service.ArticleOperationService;
import work.huangxin.share.service.PaymentService;

import javax.annotation.Resource;
import java.math.BigDecimal;
import java.util.Date;
import java.util.Map;
import java.util.UUID;

@Service
public class PaymentServiceImpl implements PaymentService {

    @Resource
    private PaymentOrderMapper paymentOrderMapper;

    @Resource
    private ArticleOperationService articleOperationService;

    @Override
    @Transactional
    public PaymentOrder createPaymentOrder(Integer userId, Integer articleId) {
        // 检查用户是否已购买
        if (checkUserPurchase(userId, articleId)) {
            throw new RuntimeException("用户已购买该文章");
        }

        // 获取文章信息
        ArticleMessage articleMessage = articleOperationService.getArticleById(articleId);
        if (articleMessage == null || articleMessage.getIsPaid() == 0) {
            throw new RuntimeException("文章不存在或不需要付费");
        }

        // 创建订单
        PaymentOrder paymentOrder = new PaymentOrder();
        paymentOrder.setOrderId(generateOrderId());
        paymentOrder.setUserId(userId);
        paymentOrder.setArticleId(articleId);
        paymentOrder.setOrderAmount(articleMessage.getPayAmount());
        paymentOrder.setOrderStatus("CREATED");
        paymentOrder.setCreateTime(new Date());

        paymentOrderMapper.insertSelective(paymentOrder);
        return paymentOrder;
    }

    @Override
    public Map<String, String> generateWxPayParams(String orderId) {
        // 这里需要实现微信支付参数的生成逻辑
        // 包括调用微信支付API，生成预支付订单等
        throw new UnsupportedOperationException("微信支付参数生成功能尚未实现");
    }

    @Override
    @Transactional
    public String handleWxPayCallback(Map<String, String> params) {
        // 这里需要实现微信支付回调的处理逻辑
        // 包括验证签名，更新订单状态等
        throw new UnsupportedOperationException("微信支付回调处理功能尚未实现");
    }

    @Override
    public PaymentOrder queryOrderStatus(String orderId) {
        return paymentOrderMapper.getOrderByOrderId(orderId);
    }

    @Override
    public boolean checkUserPurchase(Integer userId, Integer articleId) {
        Integer count = paymentOrderMapper.checkUserPurchase(userId, articleId);
        return count != null && count > 0;
    }

    // 生成唯一订单号
    private String generateOrderId() {
        return UUID.randomUUID().toString().replace("-", "");
    }
}
