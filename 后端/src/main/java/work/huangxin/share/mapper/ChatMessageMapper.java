package work.huangxin.share.mapper;

import org.apache.ibatis.annotations.Mapper;
import work.huangxin.share.model.ChatMessage;

import java.util.List;

@Mapper
public interface ChatMessageMapper {

    /**
     * 根据发送者ID和接收者ID查询聊天消息列表
     * @param senderId 发送者ID
     * @param receiverId 接收者ID
     * @return 聊天消息列表
     */
    List<ChatMessage> findBySenderIdAndReceiverId(Integer senderId, Integer receiverId);

    /**
     * 根据接收者ID查询未读消息列表
     * @param receiverId 接收者ID
     * @return 未读消息列表
     */
    List<ChatMessage> findUnreadByReceiverId(Integer receiverId);

    /**
     * 插入聊天消息
     * @param chatMessage 聊天消息
     * @return 插入结果
     */
    int insert(ChatMessage chatMessage);

    /**
     * 更新聊天消息为已读
     * @param receiverId 接收者ID
     * @param senderId 发送者ID
     * @return 更新结果
     */
    int updateToRead(Integer receiverId, Integer senderId);

    /**
     * 根据消息ID删除聊天消息
     * @param messageId 消息ID
     * @return 删除结果
     */
    int deleteById(Integer messageId);

}