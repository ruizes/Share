package work.huangxin.share.service.impl;

import org.springframework.stereotype.Service;
import work.huangxin.share.mapper.PurchaseRecordMapper;
import work.huangxin.share.model.PurchaseRecord;
import work.huangxin.share.service.PurchaseService;

import javax.annotation.Resource;
import java.util.List;

@Service
public class PurchaseServiceImpl implements PurchaseService {

    @Resource
    private PurchaseRecordMapper purchaseRecordMapper;

    @Override
    public boolean isPurchased(Integer userId, Integer articleId) {
        PurchaseRecord purchaseRecord = purchaseRecordMapper.findByUserIdAndArticleId(userId, articleId);
        return purchaseRecord != null;
    }

    @Override
    public PurchaseRecord getPurchaseRecord(Integer userId, Integer articleId) {
        return purchaseRecordMapper.findByUserIdAndArticleId(userId, articleId);
    }

    @Override
    public List<PurchaseRecord> getPurchaseRecordsByUserId(Integer userId) {
        return purchaseRecordMapper.findByUserId(userId);
    }

    @Override
    public List<PurchaseRecord> getPurchaseRecordsByArticleId(Integer articleId) {
        return purchaseRecordMapper.findByArticleId(articleId);
    }

    @Override
    public boolean createPurchaseRecord(PurchaseRecord purchaseRecord) {
        int result = purchaseRecordMapper.insert(purchaseRecord);
        return result > 0;
    }

    @Override
    public boolean updatePurchaseRecord(PurchaseRecord purchaseRecord) {
        int result = purchaseRecordMapper.update(purchaseRecord);
        return result > 0;
    }

    @Override
    public boolean deletePurchaseRecord(Integer recordId) {
        int result = purchaseRecordMapper.deleteById(recordId);
        return result > 0;
    }

}