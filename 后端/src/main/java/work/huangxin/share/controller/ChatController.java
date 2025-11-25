package work.huangxin.share.controller;

import org.springframework.web.bind.annotation.*;
import work.huangxin.share.model.ChatMessage;
import work.huangxin.share.service.ChatService;
import work.huangxin.share.util.status.BaseResponse;
import work.huangxin.share.util.status.CodeEnum;
import work.huangxin.share.util.status.ResponseData;

import javax.annotation.Resource;
import java.util.List;

@RestController
@RequestMapping("/chat")
public class ChatController {

    @Resource
    private ChatService chatService;

    /**
     * 根据发送者ID和接收者ID查询聊天消息列表
     * @param senderId 发送者ID
     * @param receiverId 接收者ID
     * @return 聊天消息列表
     */
    @GetMapping("/messages")
    public BaseResponse<List<ChatMessage>> getChatMessages(@RequestParam Integer senderId, @RequestParam Integer receiverId) {
        List<ChatMessage> chatMessages = chatService.getChatMessages(senderId, receiverId);
        return ResponseData.success(chatMessages);
    }

    /**
     * 根据接收者ID查询未读消息列表
     * @param receiverId 接收者ID
     * @return 未读消息列表
     */
    @GetMapping("/unread/{receiverId}")
    public BaseResponse<List<ChatMessage>> getUnreadChatMessages(@PathVariable Integer receiverId) {
        List<ChatMessage> unreadChatMessages = chatService.getUnreadChatMessages(receiverId);
        return ResponseData.success(unreadChatMessages);
    }

    /**
     * 发送聊天消息
     * @param chatMessage 聊天消息
     * @return 发送结果
     */
    @PostMapping("/message")
    public BaseResponse<Boolean> sendChatMessage(@RequestBody ChatMessage chatMessage) {
        boolean result = chatService.sendChatMessage(chatMessage);
        if (result) {
            return ResponseData.success(true);
        } else {
            return ResponseData.error(CodeEnum.INTERNAL_SERVER_ERROR, "发送消息失败");
        }
    }

    /**
     * 标记消息为已读
     * @param receiverId 接收者ID
     * @param senderId 发送者ID
     * @return 标记结果
     */
    @PutMapping("/read")
    public BaseResponse<Boolean> markMessageAsRead(@RequestParam Integer receiverId, @RequestParam Integer senderId) {
        boolean result = chatService.markMessageAsRead(receiverId, senderId);
        if (result) {
            return ResponseData.success(true);
        } else {
            return ResponseData.error(CodeEnum.INTERNAL_SERVER_ERROR, "标记消息为已读失败");
        }
    }

    /**
     * 删除聊天消息
     * @param messageId 消息ID
     * @return 删除结果
     */
    @DeleteMapping("/message/{messageId}")
    public BaseResponse<Boolean> deleteChatMessage(@PathVariable Integer messageId) {
        boolean result = chatService.deleteChatMessage(messageId);
        if (result) {
            return ResponseData.success(true);
        } else {
            return ResponseData.error(CodeEnum.INTERNAL_SERVER_ERROR, "删除消息失败");
        }
    }

}