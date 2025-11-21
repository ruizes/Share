package work.huangxin.share.service.impl;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tk.mybatis.mapper.entity.Example;
import work.huangxin.share.mapper.ChatMessageMapper;
import work.huangxin.share.model.ChatMessage;
import work.huangxin.share.service.ChatMessageService;

import javax.annotation.Resource;
import java.util.Date;
import java.util.List;

@Service
public class ChatMessageServiceImpl implements ChatMessageService {

    @Resource
    private ChatMessageMapper chatMessageMapper;

    @Override
    @Transactional
    public ChatMessage sendMessage(ChatMessage chatMessage) {
        chatMessage.setSendTime(new Date());
        chatMessage.setReadStatus((byte) 0); // 0表示未读
        chatMessageMapper.insertSelective(chatMessage);
        return chatMessage;
    }

    @Override
    public List<ChatMessage> getChatHistory(Integer userId1, Integer userId2) {
        return chatMessageMapper.getChatHistory(userId1, userId2);
    }

    @Override
    public Integer getUnreadMessageCount(Integer userId) {
        Example example = new Example(ChatMessage.class);
        Example.Criteria criteria = example.createCriteria();
        criteria.andEqualTo("receiverId", userId);
        criteria.andEqualTo("readStatus", 0);
        return chatMessageMapper.selectCountByExample(example);
    }

    @Override
    @Transactional
    public void markMessagesAsRead(Integer senderId, Integer receiverId) {
        chatMessageMapper.markMessagesAsRead(senderId, receiverId);
    }

    @Override
    public List<ChatMessage> getChatList(Integer userId) {
        // 这里需要实现获取用户的聊天列表逻辑
        // 可以通过查询用户作为发送者或接收者的最新消息来实现
        Example example = new Example(ChatMessage.class);
        Example.Criteria criteria = example.createCriteria();
        criteria.andEqualTo("senderId", userId)
                .orEqualTo("receiverId", userId);
        example.setOrderByClause("send_time DESC");
        return chatMessageMapper.selectByExample(example);
    }
}
