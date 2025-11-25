package work.huangxin.share.service;

import work.huangxin.share.model.PurchaseRecord;

import java.util.List;

public interface PurchaseService {

    /**
     * 检查用户是否已经购买了某篇文章
     * @param userId 用户ID
     * @param articleId 文章ID
     * @return 是否已经购买
     */
    boolean isPurchased(Integer userId, Integer articleId);

    /**
     * 根据用户ID和文章ID查询购买记录
     * @param userId 用户ID
     * @param articleId 文章ID
     * @return 购买记录
     */
    PurchaseRecord getPurchaseRecord(Integer userId, Integer articleId);

    /**
     * 根据用户ID查询购买记录列表
     * @param userId 用户ID
     * @return 购买记录列表
     */
    List<PurchaseRecord> getPurchaseRecordsByUserId(Integer userId);

    /**
     * 根据文章ID查询购买记录列表
     * @param articleId 文章ID
     * @return 购买记录列表
     */
    List<PurchaseRecord> getPurchaseRecordsByArticleId(Integer articleId);

    /**
     * 创建购买记录
     * @param purchaseRecord 购买记录
     * @return 创建结果
     */
    boolean createPurchaseRecord(PurchaseRecord purchaseRecord);

    /**
     * 更新购买记录
     * @param purchaseRecord 购买记录
     * @return 更新结果
     */
    boolean updatePurchaseRecord(PurchaseRecord purchaseRecord);

    /**
     * 删除购买记录
     * @param recordId 记录ID
     * @return 删除结果
     */
    boolean deletePurchaseRecord(Integer recordId);

}