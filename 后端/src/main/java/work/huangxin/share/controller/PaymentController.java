package work.huangxin.share.controller;

import org.springframework.web.bind.annotation.*;
import work.huangxin.share.model.PaymentOrder;
import work.huangxin.share.service.PaymentService;
import work.huangxin.share.util.status.BaseResponse;
import work.huangxin.share.util.status.CodeEnum;
import work.huangxin.share.util.status.ResponseData;

import javax.annotation.Resource;
import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@RestController
@RequestMapping("/wx/api/payment")
public class PaymentController {

    @Resource
    private PaymentService paymentService;

    // 创建支付订单
    @PostMapping("/createOrder")
    public ResponseData<PaymentOrder> createPaymentOrder(@RequestParam Integer userId, @RequestParam Integer articleId) {
        PaymentOrder paymentOrder = paymentService.createPaymentOrder(userId, articleId);
        return ResponseData.out(CodeEnum.SUCCESS, paymentOrder);
    }

    // 生成微信支付参数
    @GetMapping("/wxPayParams")
    public ResponseData<Map<String, String>> generateWxPayParams(@RequestParam String orderId) {
        Map<String, String> params = paymentService.generateWxPayParams(orderId);
        return ResponseData.out(CodeEnum.SUCCESS, params);
    }

    // 微信支付回调
    @PostMapping("/wxPayCallback")
    public String handleWxPayCallback(HttpServletRequest request) {
        // 这里需要解析微信支付回调的参数
        // 由于微信支付回调参数是XML格式，需要进行解析
        throw new UnsupportedOperationException("微信支付回调处理功能尚未实现");
    }

    // 查询订单状态
    @GetMapping("/orderStatus")
    public ResponseData<PaymentOrder> queryOrderStatus(@RequestParam String orderId) {
        PaymentOrder paymentOrder = paymentService.queryOrderStatus(orderId);
        return ResponseData.out(CodeEnum.SUCCESS, paymentOrder);
    }

    // 检查用户是否已购买文章
    @GetMapping("/checkPurchase")
    public ResponseData<Boolean> checkUserPurchase(@RequestParam Integer userId, @RequestParam Integer articleId) {
        boolean hasPurchased = paymentService.checkUserPurchase(userId, articleId);
        return ResponseData.out(CodeEnum.SUCCESS, hasPurchased);
    }
}
