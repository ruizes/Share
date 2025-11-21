package work.huangxin.share.controller;

import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import work.huangxin.share.model.ChatMessage;
import work.huangxin.share.service.ChatMessageService;

import javax.annotation.Resource;

@Controller
public class WebSocketChatController {

    @Resource
    private SimpMessagingTemplate messagingTemplate;

    @Resource
    private ChatMessageService chatMessageService;

    @MessageMapping("/chat.sendMessage")
    @SendTo("/topic/public")
    public ChatMessage sendMessage(@Payload ChatMessage chatMessage) {
        // 保存消息到数据库
        chatMessageService.sendMessage(chatMessage);
        // 发送消息给接收者
        messagingTemplate.convertAndSend("/queue/chat/" + chatMessage.getReceiverId(), chatMessage);
        return chatMessage;
    }

    @MessageMapping("/chat.addUser")
    @SendTo("/topic/public")
    public ChatMessage addUser(@Payload ChatMessage chatMessage) {
        // 可以在这里处理用户加入聊天的逻辑
        return chatMessage;
    }
}
