package work.huangxin.share.mapper;

import org.apache.ibatis.annotations.Param;
import tk.mybatis.mapper.common.Mapper;
import work.huangxin.share.model.ChatMessage;

import java.util.List;

public interface ChatMessageMapper extends Mapper<ChatMessage> {

    List<ChatMessage> findBySessionId(@Param("sessionId") Integer sessionId);

    void markMessagesAsRead(@Param("sessionId") Integer sessionId, @Param("receiverId") Integer receiverId);

}
