package work.huangxin.share.service.impl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tk.mybatis.mapper.entity.Example;
import work.huangxin.share.mapper.ChatMessageMapper;
import work.huangxin.share.mapper.ChatSessionMapper;
import work.huangxin.share.model.ChatMessage;
import work.huangxin.share.model.ChatSession;
import work.huangxin.share.service.ChatService;

import java.util.ArrayList;
import java.util.List;

@Service
@Transactional
public class ChatServiceImpl implements ChatService {

    @Autowired
    private ChatSessionMapper chatSessionMapper;

    @Autowired
    private ChatMessageMapper chatMessageMapper;

    @Override
    public ChatSession getOrCreateSession(Integer user1Id, Integer user2Id) {
        // 查找现有会话
        ChatSession session = chatSessionMapper.findByUserIds(user1Id, user2Id);
        if (session == null) {
            session = chatSessionMapper.findByUserIds(user2Id, user1Id);
        }

        // 如果没有现有会话，创建新会话
        if (session == null) {
            session = new ChatSession();
            session.setUser1Id(user1Id);
            session.setUser2Id(user2Id);
            chatSessionMapper.insertSelective(session);
        }

        return session;
    }

    @Override
    public void sendMessage(ChatMessage chatMessage) {
        chatMessageMapper.insertSelective(chatMessage);
    }

    @Override
    public List<ChatMessage> getMessagesBySessionId(Integer sessionId) {
        return chatMessageMapper.findBySessionId(sessionId);
    }

    @Override
    public void markMessagesAsRead(Integer sessionId, Integer receiverId) {
        chatMessageMapper.markMessagesAsRead(sessionId, receiverId);
    }

    @Override
    public List<ChatSession> getUserSessions(Integer userId) {
        Example example = new Example(ChatSession.class);
        Example.Criteria criteria = example.createCriteria();
        criteria.orEqualTo("user1Id", userId);
        criteria.orEqualTo("user2Id", userId);
        return chatSessionMapper.selectByExample(example);
    }

}
