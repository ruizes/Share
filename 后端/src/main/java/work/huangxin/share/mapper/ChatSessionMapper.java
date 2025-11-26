package work.huangxin.share.mapper;

import org.apache.ibatis.annotations.Param;
import tk.mybatis.mapper.common.Mapper;
import work.huangxin.share.model.ChatSession;

public interface ChatSessionMapper extends Mapper<ChatSession> {

    ChatSession findByUserIds(@Param("user1Id") Integer user1Id, @Param("user2Id") Integer user2Id);

}
