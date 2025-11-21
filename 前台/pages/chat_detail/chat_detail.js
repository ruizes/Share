const app = getApp()
const api = app.globalData.api

Page({
  /**
   * 页面的初始数据
   */
  data: {
    messageList: [],
    userInfo: {},
    chatUser: {},
    inputValue: '',
    scrollIntoView: '',
    websocketConnected: false,
    websocketUrl: ''
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    // 获取用户信息
    this.setData({
      userInfo: wx.getStorageSync('userInfo') || {},
      chatUserId: options.userId
    })
    
    // 加载聊天历史
    this.loadChatHistory()
    
    // 加载聊天用户信息
    this.loadChatUserInfo()
    
    // 连接WebSocket
    this.connectWebSocket()
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {
    // 页面显示时重新加载数据
    this.loadChatHistory()
    
    // 标记消息已读
    this.markMessagesAsRead()
  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {
    // 关闭WebSocket连接
    if (this.data.websocketConnected) {
      wx.closeSocket()
    }
  },

  /**
   * 加载聊天历史
   */
  loadChatHistory: function () {
    wx.request({
      url: api + '/chat/history',
      data: {
        userId: this.data.userInfo.userId,
        otherUserId: this.data.chatUserId
      },
      header: {
        'authorization': wx.getStorageSync('token')
      },
      success: (res) => {
        if (res.data.code === 200) {
          this.setData({
            messageList: res.data.data
          })
          
          // 滚动到底部
          this.scrollToBottom()
        } else {
          wx.showToast({
            title: '加载失败',
            icon: 'none'
          })
        }
      },
      fail: () => {
        wx.showToast({
          title: '网络错误',
          icon: 'none'
        })
      }
    })
  },

  /**
   * 加载聊天用户信息
   */
  loadChatUserInfo: function () {
    wx.request({
      url: api + '/user/info',
      data: {
        userId: this.data.chatUserId
      },
      header: {
        'authorization': wx.getStorageSync('token')
      },
      success: (res) => {
        if (res.data.code === 200) {
          this.setData({
            chatUser: res.data.data
          })
        }
      }
    })
  },

  /**
   * 连接WebSocket
   */
  connectWebSocket: function () {
    const token = wx.getStorageSync('token')
    const websocketUrl = api.replace('http://', 'ws://') + '/ws/chat?token=' + token
    
    wx.connectSocket({
      url: websocketUrl,
      success: () => {
        console.log('WebSocket连接成功')
      },
      fail: () => {
        console.error('WebSocket连接失败')
      }
    })
    
    // 监听WebSocket连接打开
    wx.onSocketOpen(() => {
      console.log('WebSocket连接已打开')
      this.setData({
        websocketConnected: true
      })
      
      // 添加用户到WebSocket会话
      this.addUserToWebSocket()
    })
    
    // 监听WebSocket收到消息
    wx.onSocketMessage((res) => {
      console.log('收到WebSocket消息:', res.data)
      const message = JSON.parse(res.data)
      
      // 添加消息到列表
      this.setData({
        messageList: [...this.data.messageList, message]
      })
      
      // 滚动到底部
      this.scrollToBottom()
      
      // 标记消息已读
      if (message.senderId === this.data.chatUserId) {
        this.markMessagesAsRead()
      }
    })
    
    // 监听WebSocket连接关闭
    wx.onSocketClose(() => {
      console.log('WebSocket连接已关闭')
      this.setData({
        websocketConnected: false
      })
    })
    
    // 监听WebSocket错误
    wx.onSocketError((error) => {
      console.error('WebSocket错误:', error)
    })
  },

  /**
   * 添加用户到WebSocket会话
   */
  addUserToWebSocket: function () {
    if (this.data.websocketConnected) {
      wx.sendSocketMessage({
        data: JSON.stringify({
          type: 'addUser',
          userId: this.data.userInfo.userId
        })
      })
    }
  },

  /**
   * 发送消息
   */
  sendMessage: function () {
    const content = this.data.inputValue.trim()
    if (!content) return
    
    // 构造消息对象
    const message = {
      messageId: Date.now(),
      senderId: this.data.userInfo.userId,
      receiverId: this.data.chatUserId,
      messageContent: content,
      sendTime: new Date().toLocaleTimeString(),
      readStatus: 0
    }
    
    // 添加到消息列表
    this.setData({
      messageList: [...this.data.messageList, message],
      inputValue: ''
    })
    
    // 滚动到底部
    this.scrollToBottom()
    
    // 发送消息到服务器
    if (this.data.websocketConnected) {
      wx.sendSocketMessage({
        data: JSON.stringify({
          type: 'chatMessage',
          ...message
        })
      })
    } else {
      // WebSocket未连接时，使用HTTP发送
      this.sendHttpMessage(content)
    }
  },

  /**
   * 使用HTTP发送消息
   */
  sendHttpMessage: function (content) {
    wx.request({
      url: api + '/chat/send',
      method: 'POST',
      data: {
        senderId: this.data.userInfo.userId,
        receiverId: this.data.chatUserId,
        messageContent: content
      },
      header: {
        'authorization': wx.getStorageSync('token'),
        'content-type': 'application/json'
      },
      success: (res) => {
        if (res.data.code !== 200) {
          wx.showToast({
            title: '发送失败',
            icon: 'none'
          })
        }
      },
      fail: () => {
        wx.showToast({
          title: '网络错误',
          icon: 'none'
        })
      }
    })
  },

  /**
   * 输入框内容变化
   */
  onInputChange: function (e) {
    this.setData({
      inputValue: e.detail.value
    })
  },

  /**
   * 滚动到底部
   */
  scrollToBottom: function () {
    const scrollIntoView = 'message-' + Date.now()
    this.setData({
      scrollIntoView: scrollIntoView
    })
    
    // 延迟执行，确保DOM已更新
    setTimeout(() => {
      this.setData({
        scrollIntoView: scrollIntoView
      })
    }, 100)
  },

  /**
   * 标记消息已读
   */
  markMessagesAsRead: function () {
    wx.request({
      url: api + '/chat/mark-read',
      method: 'POST',
      data: {
        userId: this.data.userInfo.userId,
        otherUserId: this.data.chatUserId
      },
      header: {
        'authorization': wx.getStorageSync('token'),
        'content-type': 'application/json'
      },
      success: (res) => {
        if (res.data.code === 200) {
          // 更新消息列表中的已读状态
          this.setData({
            messageList: this.data.messageList.map(message => ({
              ...message,
              readStatus: 1
            }))
          })
        }
      }
    })
  },

  /**
   * 返回上一页
   */
  goBack: function () {
    wx.navigateBack()
  }
})
