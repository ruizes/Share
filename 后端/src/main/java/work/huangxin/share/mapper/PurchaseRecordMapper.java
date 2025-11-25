package work.huangxin.share.mapper;

import org.apache.ibatis.annotations.Mapper;
import work.huangxin.share.model.PurchaseRecord;

import java.util.List;

@Mapper
public interface PurchaseRecordMapper {

    /**
     * 根据用户ID和文章ID查询购买记录
     * @param userId 用户ID
     * @param articleId 文章ID
     * @return 购买记录
     */
    PurchaseRecord findByUserIdAndArticleId(Integer userId, Integer articleId);

    /**
     * 根据用户ID查询购买记录列表
     * @param userId 用户ID
     * @return 购买记录列表
     */
    List<PurchaseRecord> findByUserId(Integer userId);

    /**
     * 根据文章ID查询购买记录列表
     * @param articleId 文章ID
     * @return 购买记录列表
     */
    List<PurchaseRecord> findByArticleId(Integer articleId);

    /**
     * 插入购买记录
     * @param purchaseRecord 购买记录
     * @return 插入结果
     */
    int insert(PurchaseRecord purchaseRecord);

    /**
     * 更新购买记录
     * @param purchaseRecord 购买记录
     * @return 更新结果
     */
    int update(PurchaseRecord purchaseRecord);

    /**
     * 根据记录ID删除购买记录
     * @param recordId 记录ID
     * @return 删除结果
     */
    int deleteById(Integer recordId);

}