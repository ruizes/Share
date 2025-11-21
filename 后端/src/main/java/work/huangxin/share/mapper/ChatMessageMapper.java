package work.huangxin.share.mapper;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import tk.mybatis.mapper.common.BaseMapper;
import work.huangxin.share.model.ChatMessage;

import java.util.List;

@Mapper
public interface ChatMessageMapper extends BaseMapper<ChatMessage> {

    // 获取用户之间的聊天记录
    List<ChatMessage> getChatHistory(@Param("userId1") Integer userId1, @Param("userId2") Integer userId2);

    // 获取用户的未读消息数量
    Integer getUnreadMessageCount(@Param("userId") Integer userId);

    // 标记消息为已读
    void markMessagesAsRead(@Param("senderId") Integer senderId, @Param("receiverId") Integer receiverId);
}
