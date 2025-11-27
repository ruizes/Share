package work.huangxin.share.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import work.huangxin.share.model.ChatMessage;
import work.huangxin.share.model.ChatSession;
import work.huangxin.share.service.ChatService;
import work.huangxin.share.util.status.BaseResponse;
import work.huangxin.share.util.status.CodeEnum;
import work.huangxin.share.util.status.ResponseData;

import java.util.List;

@RestController
@RequestMapping("/chat")
public class ChatController {

    @Autowired
    private ChatService chatService;

    @PostMapping("/session")
    public BaseResponse getOrCreateSession(@RequestParam Integer user1Id, @RequestParam Integer user2Id) {
        ChatSession session = chatService.getOrCreateSession(user1Id, user2Id);
        return ResponseData.success(session);
    }

    @PostMapping("/message")
    public BaseResponse sendMessage(@RequestBody ChatMessage chatMessage) {
        chatService.sendMessage(chatMessage);
        return ResponseData.success();
    }

    @GetMapping("/messages/{sessionId}")
    public BaseResponse getMessages(@PathVariable Integer sessionId) {
        List<ChatMessage> messages = chatService.getMessagesBySessionId(sessionId);
        return ResponseData.success(messages);
    }

    @PostMapping("/messages/read")
    public BaseResponse markMessagesAsRead(@RequestParam Integer sessionId, @RequestParam Integer receiverId) {
        chatService.markMessagesAsRead(sessionId, receiverId);
        return ResponseData.success();
    }

    @GetMapping("/sessions/{userId}")
    public BaseResponse getUserSessions(@PathVariable Integer userId) {
        List<ChatSession> sessions = chatService.getUserSessions(userId);
        return ResponseData.success(sessions);
    }

}
