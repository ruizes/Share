package work.huangxin.share.service;

import work.huangxin.share.model.ChatMessage;
import work.huangxin.share.model.ChatSession;

import java.util.List;

public interface ChatService {

    ChatSession getOrCreateSession(Integer user1Id, Integer user2Id);

    void sendMessage(ChatMessage chatMessage);

    List<ChatMessage> getMessagesBySessionId(Integer sessionId);

    void markMessagesAsRead(Integer sessionId, Integer receiverId);

    List<ChatSession> getUserSessions(Integer userId);

}
