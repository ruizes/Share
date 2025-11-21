const app = getApp()
const api = app.globalData.api

Page({
  /**
   * 页面的初始数据
   */
  data: {
    chatList: [],
    userInfo: {},
    unreadCount: 0
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    // 获取用户信息
    this.setData({
      userInfo: wx.getStorageSync('userInfo') || {}
    })
    
    // 加载聊天列表
    this.loadChatList()
    
    // 加载未读消息数量
    this.loadUnreadCount()
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {
    // 页面显示时重新加载数据
    this.loadChatList()
    this.loadUnreadCount()
  },

  /**
   * 加载聊天列表
   */
  loadChatList: function () {
    wx.request({
      url: api + '/chat/list',
      data: {
        userId: this.data.userInfo.userId
      },
      header: {
        'authorization': wx.getStorageSync('token')
      },
      success: (res) => {
        if (res.data.code === 200) {
          this.setData({
            chatList: res.data.data
          })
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
   * 加载未读消息数量
   */
  loadUnreadCount: function () {
    wx.request({
      url: api + '/chat/unread/count',
      data: {
        userId: this.data.userInfo.userId
      },
      header: {
        'authorization': wx.getStorageSync('token')
      },
      success: (res) => {
        if (res.data.code === 200) {
          this.setData({
            unreadCount: res.data.data
          })
          
          // 设置tabBar的未读消息数量
          if (this.data.unreadCount > 0) {
            wx.setTabBarBadge({
              index: 2, // 消息tab的索引
              text: this.data.unreadCount.toString()
            })
          } else {
            wx.removeTabBarBadge({
              index: 2
            })
          }
        }
      }
    })
  },

  /**
   * 跳转到聊天详情页面
   */
  goToChatDetail: function (e) {
    const userId = e.currentTarget.dataset.userid
    wx.navigateTo({
      url: '/pages/chat_detail/chat_detail?userId=' + userId
    })
  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {
    this.loadChatList()
    this.loadUnreadCount()
    wx.stopPullDownRefresh()
  }
})
