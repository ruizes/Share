package work.huangxin.share.controller;

import org.springframework.web.bind.annotation.*;
import work.huangxin.share.model.ChatMessage;
import work.huangxin.share.service.ChatMessageService;
import work.huangxin.share.util.status.BaseResponse;
import work.huangxin.share.util.status.CodeEnum;
import work.huangxin.share.util.status.ResponseData;

import javax.annotation.Resource;
import java.util.List;

@RestController
@RequestMapping("/wx/api/chat")
public class ChatMessageController {

    @Resource
    private ChatMessageService chatMessageService;

    // 获取聊天历史
    @GetMapping("/history")
    public ResponseData<List<ChatMessage>> getChatHistory(@RequestParam Integer userId1, @RequestParam Integer userId2) {
        List<ChatMessage> chatHistory = chatMessageService.getChatHistory(userId1, userId2);
        return ResponseData.out(CodeEnum.SUCCESS, chatHistory);
    }

    // 获取未读消息数量
    @GetMapping("/unread/count")
    public ResponseData<Integer> getUnreadMessageCount(@RequestParam Integer userId) {
        Integer count = chatMessageService.getUnreadMessageCount(userId);
        return ResponseData.out(CodeEnum.SUCCESS, count);
    }

    // 标记消息为已读
    @PostMapping("/mark/read")
    public ResponseData<Void> markMessagesAsRead(@RequestParam Integer senderId, @RequestParam Integer receiverId) {
        chatMessageService.markMessagesAsRead(senderId, receiverId);
        return ResponseData.out(CodeEnum.SUCCESS);
    }

    // 获取聊天列表
    @GetMapping("/list")
    public ResponseData<List<ChatMessage>> getChatList(@RequestParam Integer userId) {
        List<ChatMessage> chatList = chatMessageService.getChatList(userId);
        return ResponseData.out(CodeEnum.SUCCESS, chatList);
    }
}
