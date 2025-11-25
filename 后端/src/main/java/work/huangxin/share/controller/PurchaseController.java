package work.huangxin.share.controller;

import org.springframework.web.bind.annotation.*;
import work.huangxin.share.model.PurchaseRecord;
import work.huangxin.share.service.PurchaseService;
import work.huangxin.share.util.status.BaseResponse;
import work.huangxin.share.util.status.CodeEnum;
import work.huangxin.share.util.status.ResponseData;

import javax.annotation.Resource;
import java.util.List;

@RestController
@RequestMapping("/purchase")
public class PurchaseController {

    @Resource
    private PurchaseService purchaseService;

    /**
     * 检查用户是否已经购买了某篇文章
     * @param userId 用户ID
     * @param articleId 文章ID
     * @return 检查结果
     */
    @GetMapping("/check")
    public BaseResponse<Boolean> checkPurchase(@RequestParam Integer userId, @RequestParam Integer articleId) {
        boolean isPurchased = purchaseService.isPurchased(userId, articleId);
        return ResponseData.success(isPurchased);
    }

    /**
     * 根据用户ID和文章ID查询购买记录
     * @param userId 用户ID
     * @param articleId 文章ID
     * @return 购买记录
     */
    @GetMapping("/record")
    public BaseResponse<PurchaseRecord> getPurchaseRecord(@RequestParam Integer userId, @RequestParam Integer articleId) {
        PurchaseRecord purchaseRecord = purchaseService.getPurchaseRecord(userId, articleId);
        if (purchaseRecord != null) {
            return ResponseData.success(purchaseRecord);
        } else {
            return ResponseData.error(CodeEnum.NOT_FOUND, "购买记录不存在");
        }
    }

    /**
     * 根据用户ID查询购买记录列表
     * @param userId 用户ID
     * @return 购买记录列表
     */
    @GetMapping("/records/user/{userId}")
    public BaseResponse<List<PurchaseRecord>> getPurchaseRecordsByUserId(@PathVariable Integer userId) {
        List<PurchaseRecord> purchaseRecords = purchaseService.getPurchaseRecordsByUserId(userId);
        return ResponseData.success(purchaseRecords);
    }

    /**
     * 根据文章ID查询购买记录列表
     * @param articleId 文章ID
     * @return 购买记录列表
     */
    @GetMapping("/records/article/{articleId}")
    public BaseResponse<List<PurchaseRecord>> getPurchaseRecordsByArticleId(@PathVariable Integer articleId) {
        List<PurchaseRecord> purchaseRecords = purchaseService.getPurchaseRecordsByArticleId(articleId);
        return ResponseData.success(purchaseRecords);
    }

    /**
     * 创建购买记录
     * @param purchaseRecord 购买记录
     * @return 创建结果
     */
    @PostMapping("/record")
    public BaseResponse<Boolean> createPurchaseRecord(@RequestBody PurchaseRecord purchaseRecord) {
        boolean result = purchaseService.createPurchaseRecord(purchaseRecord);
        if (result) {
            return ResponseData.success(true);
        } else {
            return ResponseData.error(CodeEnum.INTERNAL_SERVER_ERROR, "创建购买记录失败");
        }
    }

    /**
     * 更新购买记录
     * @param purchaseRecord 购买记录
     * @return 更新结果
     */
    @PutMapping("/record")
    public BaseResponse<Boolean> updatePurchaseRecord(@RequestBody PurchaseRecord purchaseRecord) {
        boolean result = purchaseService.updatePurchaseRecord(purchaseRecord);
        if (result) {
            return ResponseData.success(true);
        } else {
            return ResponseData.error(CodeEnum.INTERNAL_SERVER_ERROR, "更新购买记录失败");
        }
    }

    /**
     * 删除购买记录
     * @param recordId 记录ID
     * @return 删除结果
     */
    @DeleteMapping("/record/{recordId}")
    public BaseResponse<Boolean> deletePurchaseRecord(@PathVariable Integer recordId) {
        boolean result = purchaseService.deletePurchaseRecord(recordId);
        if (result) {
            return ResponseData.success(true);
        } else {
            return ResponseData.error(CodeEnum.INTERNAL_SERVER_ERROR, "删除购买记录失败");
        }
    }

}