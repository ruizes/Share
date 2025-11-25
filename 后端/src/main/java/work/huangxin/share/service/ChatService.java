package work.huangxin.share.service;

import work.huangxin.share.model.ChatMessage;

import java.util.List;

public interface ChatService {

    /**
     * 根据发送者ID和接收者ID查询聊天消息列表
     * @param senderId 发送者ID
     * @param receiverId 接收者ID
     * @return 聊天消息列表
     */
    List<ChatMessage> getChatMessages(Integer senderId, Integer receiverId);

    /**
     * 根据接收者ID查询未读消息列表
     * @param receiverId 接收者ID
     * @return 未读消息列表
     */
    List<ChatMessage> getUnreadChatMessages(Integer receiverId);

    /**
     * 发送聊天消息
     * @param chatMessage 聊天消息
     * @return 发送结果
     */
    boolean sendChatMessage(ChatMessage chatMessage);

    /**
     * 标记消息为已读
     * @param receiverId 接收者ID
     * @param senderId 发送者ID
     * @return 标记结果
     */
    boolean markMessageAsRead(Integer receiverId, Integer senderId);

    /**
     * 删除聊天消息
     * @param messageId 消息ID
     * @return 删除结果
     */
    boolean deleteChatMessage(Integer messageId);

}