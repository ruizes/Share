package work.huangxin.share.service;

import work.huangxin.share.model.ChatMessage;

import java.util.List;

public interface ChatMessageService {

    // 发送消息
    ChatMessage sendMessage(ChatMessage chatMessage);

    // 获取聊天历史
    List<ChatMessage> getChatHistory(Integer userId1, Integer userId2);

    // 获取未读消息数量
    Integer getUnreadMessageCount(Integer userId);

    // 标记消息为已读
    void markMessagesAsRead(Integer senderId, Integer receiverId);

    // 获取用户的聊天列表
    List<ChatMessage> getChatList(Integer userId);
}
