package work.huangxin.share.controller;

import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import work.huangxin.share.model.ChatMessage;

import javax.annotation.Resource;

@Controller
public class WebSocketController {

    @Resource
    private SimpMessagingTemplate messagingTemplate;

    /**
     * 发送聊天消息
     * @param chatMessage 聊天消息
     * @return 聊天消息
     */
    @MessageMapping("/chat/send")
    public ChatMessage sendChatMessage(ChatMessage chatMessage) {
        // 发送消息给指定接收者
        messagingTemplate.convertAndSend("/queue/chat/" + chatMessage.getReceiverId(), chatMessage);
        // 发送消息给发送者（用于确认消息已发送）
        messagingTemplate.convertAndSend("/queue/chat/" + chatMessage.getSenderId(), chatMessage);
        return chatMessage;
    }

    /**
     * 广播消息
     * @param chatMessage 聊天消息
     * @return 聊天消息
     */
    @MessageMapping("/chat/broadcast")
    @SendTo("/topic/chat")
    public ChatMessage broadcastChatMessage(ChatMessage chatMessage) {
        return chatMessage;
    }

}