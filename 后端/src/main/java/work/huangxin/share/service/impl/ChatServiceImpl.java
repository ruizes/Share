package work.huangxin.share.service.impl;

import org.springframework.stereotype.Service;
import work.huangxin.share.mapper.ChatMessageMapper;
import work.huangxin.share.model.ChatMessage;
import work.huangxin.share.service.ChatService;

import javax.annotation.Resource;
import java.util.Date;
import java.util.List;

@Service
public class ChatServiceImpl implements ChatService {

    @Resource
    private ChatMessageMapper chatMessageMapper;

    @Override
    public List<ChatMessage> getChatMessages(Integer senderId, Integer receiverId) {
        return chatMessageMapper.findBySenderIdAndReceiverId(senderId, receiverId);
    }

    @Override
    public List<ChatMessage> getUnreadChatMessages(Integer receiverId) {
        return chatMessageMapper.findUnreadByReceiverId(receiverId);
    }

    @Override
    public boolean sendChatMessage(ChatMessage chatMessage) {
        chatMessage.setSendTime(new Date());
        chatMessage.setIsRead(false);
        int result = chatMessageMapper.insert(chatMessage);
        return result > 0;
    }

    @Override
    public boolean markMessageAsRead(Integer receiverId, Integer senderId) {
        int result = chatMessageMapper.updateToRead(receiverId, senderId);
        return result > 0;
    }

    @Override
    public boolean deleteChatMessage(Integer messageId) {
        int result = chatMessageMapper.deleteById(messageId);
        return result > 0;
    }

}