const App = {
    globalData: {
        userInfo: null,
        token: null,
        themeMessage: [],
        currentThemeId: -1,
        currentArticle: null,
        currentComments: [],
        isLike: false,
        new_article: [],
        new_end: false,
        new_page: 1,
        new_likeArticle: [],
        new_likeArticle_end: false,
        new_likeArticle_page: 1,
        new_notice: [],
        new_notice_end: false,
        new_notice_page: 1,
        userId: null,
        isAnonymousComment: false,
        isAnonymousReplay: false,
        currentCommentId: null,
        commentMode: 'comment',
        my_article: [],
        my_article_end: false,
        my_article_page: 1
    },
    
    showLoading(text = '加载中...') {
        const overlay = document.getElementById('loading-overlay');
        document.getElementById('loading-text').textContent = text;
        overlay.style.display = 'flex';
    },
    
    hideLoading() {
        document.getElementById('loading-overlay').style.display = 'none';
    },
    
    showToast(text, duration = 2000) {
        const toast = document.getElementById('toast');
        toast.textContent = text;
        toast.style.display = 'block';
        setTimeout(() => {
            toast.style.display = 'none';
        }, duration);
    },
    
    showModal(options) {
        const { title = '提示', content, confirmText = '确定', cancelText = '取消', onConfirm, onCancel } = options;
        
        const modal = document.getElementById('modal');
        document.getElementById('modal-title').textContent = title;
        document.getElementById('modal-text').textContent = content;
        
        const cancelBtn = document.getElementById('modal-cancel');
        const confirmBtn = document.getElementById('modal-confirm');
        
        cancelBtn.textContent = cancelText;
        confirmBtn.textContent = confirmText;
        
        cancelBtn.style.display = onCancel ? 'block' : 'none';
        
        const handleConfirm = () => {
            modal.style.display = 'none';
            confirmBtn.removeEventListener('click', handleConfirm);
            cancelBtn.removeEventListener('click', handleCancel);
            if (onConfirm) onConfirm();
        };
        
        const handleCancel = () => {
            modal.style.display = 'none';
            confirmBtn.removeEventListener('click', handleConfirm);
            cancelBtn.removeEventListener('click', handleCancel);
            if (onCancel) onCancel();
        };
        
        confirmBtn.addEventListener('click', handleConfirm);
        if (onCancel) {
            cancelBtn.addEventListener('click', handleCancel);
        }
        
        modal.style.display = 'flex';
    },
    
    checkLogin() {
        const userInfo = localStorage.getItem('userInfo');
        const token = localStorage.getItem('token');
        
        if (userInfo && token) {
            this.globalData.userInfo = JSON.parse(userInfo);
            this.globalData.token = token;
            return true;
        }
        return false;
    },
    
    setLogin(userInfo, token) {
        this.globalData.userInfo = userInfo;
        this.globalData.token = token;
        localStorage.setItem('userInfo', JSON.stringify(userInfo));
        localStorage.setItem('token', token);
    },
    
    logout() {
        this.globalData.userInfo = null;
        this.globalData.token = null;
        localStorage.removeItem('userInfo');
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
    },
    
    requireLogin(callback) {
        if (this.checkLogin()) {
            callback();
        } else {
            this.showModal({
                title: '提示',
                content: '请先登录',
                confirmText: '去登录',
                onConfirm: () => {
                    Router.navigateTo('login');
                }
            });
        }
    },
    
    getUserId() {
        const userId = localStorage.getItem('userId');
        if (userId && userId.length <= 5) {
            return userId;
        }
        return null;
    },
    
    init() {
        this.checkLogin();
        this.bindGlobalEvents();
        Router.render();
    },
    
    bindGlobalEvents() {
        const loginBtn = document.getElementById('login-btn');
        if (loginBtn) {
            loginBtn.addEventListener('click', () => PageLogin.handleLogin());
        }
        
        const guestLoginBtn = document.getElementById('guest-login-btn');
        if (guestLoginBtn) {
            guestLoginBtn.addEventListener('click', () => PageLogin.handleGuestLogin());
        }
        
        const userAvatarBtn = document.getElementById('user-avatar-btn');
        if (userAvatarBtn) {
            userAvatarBtn.addEventListener('click', () => {
                App.requireLogin(() => {
                    Router.navigateTo('me', { id: -1 });
                });
            });
        }
        
        const navTabs = document.querySelectorAll('.nav-tab');
        navTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const tabName = tab.dataset.tab;
                PageIndex.switchTab(tabName);
            });
        });
        
        const fabBtn = document.getElementById('fab-btn');
        if (fabBtn) {
            fabBtn.addEventListener('click', () => {
                App.requireLogin(() => {
                    Router.navigateTo('add');
                });
            });
        }
        
        const detailBackBtn = document.getElementById('detail-back-btn');
        if (detailBackBtn) {
            detailBackBtn.addEventListener('click', () => Router.navigateBack());
        }
        
        const addBackBtn = document.getElementById('add-back-btn');
        if (addBackBtn) {
            addBackBtn.addEventListener('click', () => Router.navigateBack());
        }
        
        const meBackBtn = document.getElementById('me-back-btn');
        if (meBackBtn) {
            meBackBtn.addEventListener('click', () => Router.navigateBack());
        }
        
        const commentInputBtn = document.getElementById('comment-input-btn');
        if (commentInputBtn) {
            commentInputBtn.addEventListener('click', () => PageDetail.showCommentPopup());
        }
        
        const commentPopupMask = document.getElementById('comment-popup-mask');
        if (commentPopupMask) {
            commentPopupMask.addEventListener('click', () => PageDetail.hideCommentPopup());
        }
        
        const commentSendBtn = document.getElementById('comment-send-btn');
        if (commentSendBtn) {
            commentSendBtn.addEventListener('click', () => PageDetail.sendComment());
        }
        
        const likeBtn = document.getElementById('like-btn');
        if (likeBtn) {
            likeBtn.addEventListener('click', () => PageDetail.toggleLike());
        }
        
        const publishBtn = document.getElementById('publish-btn');
        if (publishBtn) {
            publishBtn.addEventListener('click', () => PageAdd.publish());
        }
        
        const previewBtn = document.getElementById('preview-btn');
        if (previewBtn) {
            previewBtn.addEventListener('click', () => PageAdd.preview());
        }
        
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => PageMe.logout());
        }
    }
};

const PageLogin = {
    init() {
        console.log('Login page init');
    },
    
    handleLogin() {
        const nickname = document.getElementById('login-nickname').value.trim();
        if (!nickname) {
            App.showToast('请输入昵称');
            return;
        }
        
        App.showLoading('登录中...');
        
        const userInfo = {
            nickName: nickname,
            avatarUrl: '',
            gender: 1,
            city: '',
            province: '',
            country: ''
        };
        
        API.request({
            url: '/Login?code=h5_' + Date.now(),
            method: 'POST',
            data: {
                userNickname: nickname,
                userGender: 1,
                userAvatar: '',
                userCity: '',
                userProvince: '',
                userCountry: ''
            }
        }).then(result => {
            App.hideLoading();
            if (result.code === 200) {
                App.setLogin(userInfo, result.data);
                App.showToast('登录成功');
                setTimeout(() => {
                    Router.navigateTo('index');
                }, 500);
            } else {
                App.showModal({
                    title: '登录失败',
                    content: result.msg || '请稍后重试'
                });
            }
        }).catch(() => {
            App.hideLoading();
            App.showToast('网络请求失败');
        });
    },
    
    handleGuestLogin() {
        Router.navigateTo('index');
    }
};

const PageIndex = {
    currentTab: 'recommend',
    
    init() {
        console.log('Index page init');
        this.updateAvatar();
        this.loadThemes();
        this.loadArticles(1);
        this.loadLikeArticles(1);
        this.loadNotices(1);
    },
    
    updateAvatar() {
        const avatarImg = document.getElementById('header-avatar');
        if (App.globalData.userInfo && App.globalData.userInfo.avatarUrl) {
            avatarImg.src = App.globalData.userInfo.avatarUrl;
        }
    },
    
    switchTab(tabName) {
        this.currentTab = tabName;
        
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.classList.remove('active');
            if (tab.dataset.tab === tabName) {
                tab.classList.add('active');
            }
        });
        
        document.getElementById('tab-recommend').style.display = tabName === 'recommend' ? 'block' : 'none';
        document.getElementById('tab-home').style.display = tabName === 'home' ? 'block' : 'none';
        document.getElementById('tab-notice').style.display = tabName === 'notice' ? 'block' : 'none';
        
        if (tabName === 'home' && App.globalData.new_likeArticle.length === 0) {
            this.loadLikeArticles(1);
        }
        if (tabName === 'notice' && App.globalData.new_notice.length === 0) {
            this.loadNotices(1);
        }
    },
    
    loadThemes() {
        API.getAllTheme().then(result => {
            if (result.code === 200) {
                App.globalData.themeMessage = result.data;
                localStorage.setItem('themeMessage', JSON.stringify(result.data));
            }
        });
    },
    
    loadArticles(page) {
        if (App.globalData.new_end && page > 1) {
            return;
        }
        
        App.globalData.new_page = page;
        
        API.getNewArticle(page).then(result => {
            if (result.code === 200) {
                if (page === 1) {
                    App.globalData.new_article = result.data.list;
                } else {
                    App.globalData.new_article = App.globalData.new_article.concat(result.data.list);
                }
                
                if (page >= result.data.pages) {
                    App.globalData.new_end = true;
                }
                
                this.renderArticles();
            }
        });
    },
    
    loadLikeArticles(page) {
        if (App.globalData.new_likeArticle_end && page > 1) {
            return;
        }
        
        App.globalData.new_likeArticle_page = page;
        
        API.getAllLikeArticle(page).then(result => {
            if (result.code === 200) {
                if (page === 1) {
                    App.globalData.new_likeArticle = result.data.list;
                } else {
                    App.globalData.new_likeArticle = App.globalData.new_likeArticle.concat(result.data.list);
                }
                
                if (page >= result.data.pages) {
                    App.globalData.new_likeArticle_end = true;
                }
                
                this.renderLikeArticles();
            }
        });
    },
    
    loadNotices(page) {
        if (!App.checkLogin() || (App.globalData.new_notice_end && page > 1)) {
            return;
        }
        
        App.globalData.new_notice_page = page;
        
        API.getNoticeMessage(page).then(result => {
            if (result.code === 200) {
                if (page === 1) {
                    App.globalData.new_notice = result.data.list;
                } else {
                    App.globalData.new_notice = App.globalData.new_notice.concat(result.data.list);
                }
                
                if (page >= result.data.pages) {
                    App.globalData.new_notice_end = true;
                }
                
                this.renderNotices();
            }
        });
    },
    
    renderArticles() {
        const container = document.getElementById('article-list');
        const articles = App.globalData.new_article;
        
        if (!articles || articles.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📝</div>
                    <div class="empty-text">暂无帖子，快来发布第一条吧！</div>
                </div>
            `;
            return;
        }
        
        container.innerHTML = articles.map(article => this.createArticleCard(article)).join('');
        
        container.querySelectorAll('.article-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const articleId = card.dataset.id;
                Router.navigateTo('detail', { article_id: articleId });
            });
        });
    },
    
    renderLikeArticles() {
        const container = document.getElementById('like-article-list');
        const articles = App.globalData.new_likeArticle;
        
        if (!articles || articles.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">🔥</div>
                    <div class="empty-text">暂无热门帖子</div>
                </div>
            `;
            return;
        }
        
        container.innerHTML = articles.map(article => this.createArticleCard(article)).join('');
        
        container.querySelectorAll('.article-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const articleId = card.dataset.id;
                Router.navigateTo('detail', { article_id: articleId });
            });
        });
    },
    
    renderNotices() {
        const container = document.getElementById('notice-list');
        const notices = App.globalData.new_notice;
        
        if (!notices || notices.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">🔔</div>
                    <div class="empty-text">暂无消息</div>
                </div>
            `;
            return;
        }
        
        const noticeTypes = ['私信', '喜欢', '评论', '回复', '系统'];
        container.innerHTML = notices.map(notice => `
            <div class="article-card" data-id="${notice.noticeId}">
                <div class="article-header">
                    <div class="article-user-info">
                        <div class="article-username">${noticeTypes[notice.noticeType] || '系统消息'}</div>
                        <div class="article-motto">${notice.noticeContent || ''}</div>
                    </div>
                </div>
                <div class="article-time">${notice.createTime || ''}</div>
            </div>
        `).join('');
    },
    
    createArticleCard(article) {
        const isAnonymous = article.isAnonymous === 1;
        const username = isAnonymous ? '匿名用户' : (article.userNickname || '用户');
        const motto = isAnonymous ? '这个人很神秘' : (article.userMotto || '这个人很懒,什么也没有留下');
        
        return `
            <div class="article-card" data-id="${article.articleId}">
                <div class="article-header">
                    <div class="article-user-avatar">
                        <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MCIgaGVpZ2h0PSI1MCIgdmlld0JveD0iMCAwIDUwIDUwIj48Y2lyY2xlIGN4PSIyNSIgY3k9IjI1IiByPSIyNSIgZmlsbD0iIzA3YzE2MCIvPjx0ZXh0IHg9IjI1IiB5PSIzNSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIyMCIgZmlsbD0id2hpdGUiPuS4quWvhTwvdGV4dD48L3N2Zz4=" alt="">
                    </div>
                    <div class="article-user-info">
                        <div class="article-username">${username}${isAnonymous ? ' 🔒' : ''}</div>
                        <div class="article-motto">${motto}</div>
                    </div>
                </div>
                <div class="article-content">${article.articleContent || ''}</div>
                <div class="article-time">${article.createTime || ''}</div>
                <div class="article-tags">
                    ${article.themeName ? `<span class="article-tag">#${article.themeName}</span>` : ''}
                </div>
            </div>
        `;
    }
};

const PageDetail = {
    articleId: null,
    
    init(params) {
        console.log('Detail page init', params);
        this.articleId = params.article_id;
        App.globalData.currentArticle = null;
        App.globalData.currentComments = [];
        App.globalData.isLike = false;
        
        this.loadArticle();
        this.loadComments(1);
    },
    
    loadArticle() {
        App.showLoading();
        
        Promise.all([
            API.getNewArticleById(this.articleId),
            App.checkLogin() ? API.checkIsLike(this.articleId) : Promise.resolve({ code: 200, data: false })
        ]).then(([articleResult, likeResult]) => {
            App.hideLoading();
            
            if (articleResult.code === 200) {
                App.globalData.currentArticle = articleResult.data;
                this.renderArticle();
            }
            
            if (likeResult.code === 200) {
                App.globalData.isLike = likeResult.data;
                this.updateLikeButton();
            }
        }).catch(() => {
            App.hideLoading();
            App.showToast('加载失败');
        });
    },
    
    loadComments(page) {
        API.getCommentById(this.articleId).then(result => {
            if (result.code === 200) {
                App.globalData.currentComments = result.data.list || [];
                this.renderComments();
            }
        });
    },
    
    renderArticle() {
        const article = App.globalData.currentArticle;
        if (!article) return;
        
        const isAnonymous = article.isAnonymous === 1;
        const username = isAnonymous ? '匿名用户' : (article.userNickname || '用户');
        const motto = isAnonymous ? '这个人很神秘' : (article.userMotto || '这个人很懒,什么也没有留下');
        
        const container = document.getElementById('detail-article');
        container.innerHTML = `
            <div class="article-card">
                <div class="article-header">
                    <div class="article-user-avatar">
                        <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MCIgaGVpZ2h0PSI1MCIgdmlld0JveD0iMCAwIDUwIDUwIj48Y2lyY2xlIGN4PSIyNSIgY3k9IjI1IiByPSIyNSIgZmlsbD0iIzA3YzE2MCIvPjx0ZXh0IHg9IjI1IiB5PSIzNSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIyMCIgZmlsbD0id2hpdGUiPuS4quWvhTwvdGV4dD48L3N2Zz4=" alt="">
                    </div>
                    <div class="article-user-info">
                        <div class="article-username">${username}${isAnonymous ? ' 🔒' : ''}</div>
                        <div class="article-motto">${motto}</div>
                    </div>
                </div>
                <div class="article-content">${article.articleContent || ''}</div>
                <div class="article-time">${article.createTime || ''}</div>
                <div class="article-tags">
                    ${article.themeName ? `<span class="article-tag">#${article.themeName}</span>` : ''}
                </div>
            </div>
        `;
    },
    
    renderComments() {
        const comments = App.globalData.currentComments;
        const container = document.getElementById('comment-list');
        
        if (!comments || comments.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">💬</div>
                    <div class="empty-text">暂无评论，快来抢沙发吧！</div>
                </div>
            `;
            return;
        }
        
        const userId = App.getUserId();
        container.innerHTML = comments.map(comment => {
            const isAnonymous = comment.isAnonymous === 1;
            const username = isAnonymous ? '匿名用户' : (comment.userNickname || '用户');
            const isOwner = userId && comment.userId == userId;
            
            let repliesHtml = '';
            if (comment.replayMessageList && comment.replayMessageList.length > 0) {
                repliesHtml = comment.replayMessageList.map(replay => {
                    const replayAnonymous = replay.isAnonymous === 1;
                    const replayUsername = replayAnonymous ? '匿名用户' : (replay.userNickname || '用户');
                    const replayOwner = userId && replay.userId == userId;
                    return `
                        <div class="comment-item comment-reply">
                            <div class="article-header" style="margin-bottom: 10px;">
                                <div class="article-user-avatar" style="width: 36px; height: 36px;">
                                    <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzNiIgaGVpZ2h0PSIzNiIgdmlld0JveD0iMCAwIDM2IDM2Ij48Y2lyY2xlIGN4PSIxOCIgY3k9IjE4IiByPSIxOCIgZmlsbD0iIzA3YzE2MCIvPjx0ZXh0IHg9IjE4IiB5PSIyNSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIxNCIgZmlsbD0id2hpdGUiPuS4quWvhTwvdGV4dD48L3N2Zz4=" alt="">
                                </div>
                                <div class="article-user-info">
                                    <div class="article-username" style="font-size: 13px;">${replayUsername}${replayAnonymous ? ' 🔒' : ''}</div>
                                </div>
                                <div style="display: flex; gap: 10px;">
                                    <span style="color: #07c160; font-size: 12px; cursor: pointer;" class="reply-btn" data-comment-id="${comment.commentId}" data-replay-id="${replay.replayId}" data-user-id="${replay.userId}" data-nickname="${replayUsername}">回复</span>
                                    ${replayOwner ? `<span style="color: #ff4d4f; font-size: 12px; cursor: pointer;" class="delete-replay-btn" data-replay-id="${replay.replayId}">删除</span>` : ''}
                                </div>
                            </div>
                            <div style="font-size: 13px; line-height: 1.6;">${replay.replayContent || ''}</div>
                            <div style="text-align: right; font-size: 11px; color: #999; margin-top: 8px;">${replay.createTime || ''}</div>
                        </div>
                    `;
                }).join('');
            }
            
            return `
                <div class="comment-item">
                    <div class="article-header" style="margin-bottom: 10px;">
                        <div class="article-user-avatar">
                            <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MCIgaGVpZ2h0PSI1MCIgdmlld0JveD0iMCAwIDUwIDUwIj48Y2lyY2xlIGN4PSIyNSIgY3k9IjI1IiByPSIyNSIgZmlsbD0iIzA3YzE2MCIvPjx0ZXh0IHg9IjI1IiB5PSIzNSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIyMCIgZmlsbD0id2hpdGUiPuS4quWvhTwvdGV4dD48L3N2Zz4=" alt="">
                        </div>
                        <div class="article-user-info">
                            <div class="article-username">${username}${isAnonymous ? ' 🔒' : ''}</div>
                        </div>
                        <div style="display: flex; gap: 10px;">
                            <span style="color: #07c160; font-size: 12px; cursor: pointer;" class="reply-btn" data-comment-id="${comment.commentId}" data-user-id="${comment.userId}" data-nickname="${username}">回复</span>
                            ${isOwner ? `<span style="color: #ff4d4f; font-size: 12px; cursor: pointer;" class="delete-comment-btn" data-comment-id="${comment.commentId}">删除</span>` : ''}
                        </div>
                    </div>
                    <div style="font-size: 14px; line-height: 1.8;">${comment.commentContent || ''}</div>
                    <div style="text-align: right; font-size: 12px; color: #999; margin-top: 10px;">${comment.createTime || ''}</div>
                    ${repliesHtml}
                </div>
            `;
        }).join('');
        
        container.querySelectorAll('.reply-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const commentId = btn.dataset.commentId;
                const userId = btn.dataset.userId;
                const nickname = btn.dataset.nickname;
                const replayId = btn.dataset.replayId;
                this.showReplyPopup(commentId, userId, nickname, replayId);
            });
        });
        
        container.querySelectorAll('.delete-comment-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const commentId = btn.dataset.commentId;
                this.deleteComment(commentId);
            });
        });
        
        container.querySelectorAll('.delete-replay-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const replayId = btn.dataset.replayId;
                this.deleteReplay(replayId);
            });
        });
    },
    
    showCommentPopup() {
        App.requireLogin(() => {
            App.globalData.commentMode = 'comment';
            document.getElementById('comment-anonymous').checked = false;
            document.getElementById('comment-textarea').value = '';
            document.getElementById('comment-textarea').placeholder = '说点什么...';
            document.getElementById('comment-popup-mask').classList.add('show');
            document.getElementById('comment-popup').classList.add('show');
            document.getElementById('comment-textarea').focus();
        });
    },
    
    showReplyPopup(commentId, userId, nickname, replayId) {
        App.requireLogin(() => {
            App.globalData.commentMode = 'replay';
            App.globalData.currentCommentId = commentId;
            App.globalData.replayUserId = userId;
            App.globalData.replayId = replayId;
            document.getElementById('comment-anonymous').checked = false;
            document.getElementById('comment-textarea').value = '';
            document.getElementById('comment-textarea').placeholder = `回复 ${nickname}`;
            document.getElementById('comment-popup-mask').classList.add('show');
            document.getElementById('comment-popup').classList.add('show');
            document.getElementById('comment-textarea').focus();
        });
    },
    
    hideCommentPopup() {
        document.getElementById('comment-popup-mask').classList.remove('show');
        document.getElementById('comment-popup').classList.remove('show');
    },
    
    sendComment() {
        const textarea = document.getElementById('comment-textarea');
        const content = textarea.value.trim();
        const isAnonymous = document.getElementById('comment-anonymous').checked;
        
        if (!content) {
            App.showToast('至少输入一个字');
            return;
        }
        
        App.showLoading('发布中...');
        
        if (App.globalData.commentMode === 'comment') {
            API.saveComment({
                commentContent: content,
                articleId: this.articleId,
                isAnonymous: isAnonymous ? 1 : 0
            }).then(result => {
                App.hideLoading();
                if (result.code === 200) {
                    App.showToast('评论成功');
                    this.hideCommentPopup();
                    textarea.value = '';
                    this.loadComments(1);
                } else {
                    App.showModal({
                        title: '提示',
                        content: result.msg || '评论失败'
                    });
                }
            }).catch(() => {
                App.hideLoading();
                App.showToast('网络请求失败');
            });
        } else {
            API.saveReplay({
                commentId: App.globalData.currentCommentId,
                userId: App.globalData.replayUserId,
                replayUserId: App.getUserId(),
                replayContent: content,
                isAnonymous: isAnonymous ? 1 : 0
            }).then(result => {
                App.hideLoading();
                if (result.code === 200) {
                    App.showToast('回复成功');
                    this.hideCommentPopup();
                    textarea.value = '';
                    this.loadComments(1);
                } else {
                    App.showModal({
                        title: '提示',
                        content: result.msg || '回复失败'
                    });
                }
            }).catch(() => {
                App.hideLoading();
                App.showToast('网络请求失败');
            });
        }
    },
    
    deleteComment(commentId) {
        App.showModal({
            title: '提示',
            content: '是否删除这条评论？',
            confirmText: '删除',
            onConfirm: () => {
                API.request({
                    url: '/deleteComment/' + commentId,
                    method: 'POST'
                }).then(result => {
                    if (result.code === 200) {
                        App.showToast('删除成功');
                        this.loadComments(1);
                    }
                });
            }
        });
    },
    
    deleteReplay(replayId) {
        App.showModal({
            title: '提示',
            content: '是否删除这条回复？',
            confirmText: '删除',
            onConfirm: () => {
                API.request({
                    url: '/deleteReplay/' + replayId,
                    method: 'POST'
                }).then(result => {
                    if (result.code === 200) {
                        App.showToast('删除成功');
                        this.loadComments(1);
                    }
                });
            }
        });
    },
    
    toggleLike() {
        App.requireLogin(() => {
            API.likeArticle(this.articleId).then(result => {
                if (result.code === 200) {
                    App.globalData.isLike = !App.globalData.isLike;
                    this.updateLikeButton();
                }
            });
        });
    },
    
    updateLikeButton() {
        const likeBtn = document.getElementById('like-btn');
        const svg = likeBtn.querySelector('svg');
        const path = svg.querySelector('path');
        
        if (App.globalData.isLike) {
            path.setAttribute('fill', '#ff4d4f');
            path.setAttribute('stroke', '#ff4d4f');
        } else {
            path.setAttribute('fill', '#999');
            path.setAttribute('stroke', '#999');
        }
    }
};

const PageAdd = {
    currentThemeId: -1,
    themes: [],
    
    init() {
        console.log('Add page init');
        this.themes = JSON.parse(localStorage.getItem('themeMessage') || '[]');
        App.globalData.currentThemeId = -1;
        document.getElementById('editor-content').value = '';
        document.getElementById('add-anonymous').checked = false;
        this.bindThemeSelect();
    },
    
    bindThemeSelect() {
        const themeBtn = document.getElementById('theme-select-btn');
        const currentTheme = document.getElementById('current-theme');
        
        themeBtn.addEventListener('click', () => {
            if (this.themes.length === 0) {
                App.showToast('暂无主题');
                return;
            }
            
            let optionsHtml = this.themes.map(theme => 
                `<div class="theme-option" data-id="${theme.themeId}">${theme.themeName}</div>`
            ).join('');
            
            App.showModal({
                title: '选择主题',
                content: '',
                confirmText: '确定',
                cancelText: '取消'
            });
            
            const modalText = document.getElementById('modal-text');
            modalText.innerHTML = `<div style="max-height: 200px; overflow-y: auto;">${optionsHtml}</div>`;
            
            setTimeout(() => {
                document.querySelectorAll('.theme-option').forEach(option => {
                    option.addEventListener('click', () => {
                        const themeId = parseInt(option.dataset.id);
                        const themeName = option.textContent;
                        App.globalData.currentThemeId = themeId;
                        currentTheme.textContent = themeName;
                        document.getElementById('modal').style.display = 'none';
                    });
                });
            }, 100);
        });
    },
    
    preview() {
        const content = document.getElementById('editor-content').value.trim();
        if (!content) {
            App.showToast('输入点东西吧');
            return;
        }
        App.showModal({
            title: '预览',
            content: content
        });
    },
    
    publish() {
        const content = document.getElementById('editor-content').value.trim();
        const isAnonymous = document.getElementById('add-anonymous').checked;
        
        if (!content) {
            App.showToast('输入点东西吧');
            return;
        }
        
        if (App.globalData.currentThemeId === -1) {
            App.showToast('请选择主题');
            return;
        }
        
        App.showModal({
            title: '提示',
            content: '确定发布么？',
            confirmText: '确定',
            onConfirm: () => {
                App.showLoading('发布中...');
                
                API.saveArticle({
                    themeId: App.globalData.currentThemeId,
                    articleContent: content,
                    isAnonymous: isAnonymous ? 1 : 0
                }).then(result => {
                    App.hideLoading();
                    if (result.code === 200) {
                        App.showToast('发布成功');
                        setTimeout(() => {
                            Router.navigateTo('index');
                        }, 1000);
                    } else {
                        App.showModal({
                            title: '提示',
                            content: result.msg || '发布失败'
                        });
                    }
                }).catch(() => {
                    App.hideLoading();
                    App.showToast('网络请求失败');
                });
            }
        });
    }
};

const PageMe = {
    userId: null,
    
    init(params) {
        console.log('Me page init', params);
        this.userId = params.id;
        
        if (this.userId == -1) {
            this.loadMyInfo();
            this.loadMyArticles(1);
            document.getElementById('logout-btn').style.display = 'block';
        } else {
            this.loadUserInfo(this.userId);
            this.loadUserArticles(this.userId, 1);
            document.getElementById('logout-btn').style.display = 'none';
        }
    },
    
    loadMyInfo() {
        const userInfo = App.globalData.userInfo;
        if (userInfo) {
            document.getElementById('profile-name').textContent = userInfo.nickName || '用户';
        }
        
        const userId = App.getUserId();
        if (userId) {
            API.getUserInfoById(userId).then(result => {
                if (result.code === 200 && result.data) {
                    const user = result.data;
                    document.getElementById('profile-name').textContent = user.userNickname || userInfo?.nickName || '用户';
                    document.getElementById('profile-motto').textContent = user.userMotto || '这个人很懒,什么也没有留下';
                }
            });
        }
    },
    
    loadUserInfo(userId) {
        API.getUserInfoById(userId).then(result => {
            if (result.code === 200 && result.data) {
                const user = result.data;
                document.getElementById('profile-name').textContent = user.userNickname || '用户';
                document.getElementById('profile-motto').textContent = user.userMotto || '这个人很懒,什么也没有留下';
            }
        });
    },
    
    loadMyArticles(page) {
        const userId = App.getUserId();
        if (!userId) return;
        
        if (App.globalData.my_article_end && page > 1) {
            return;
        }
        
        API.request({
            url: '/getUserArticle/' + userId + '/' + page,
            method: 'GET'
        }).then(result => {
            if (result.code === 200) {
                if (page === 1) {
                    App.globalData.my_article = result.data.list;
                } else {
                    App.globalData.my_article = App.globalData.my_article.concat(result.data.list);
                }
                
                if (page >= result.data.pages) {
                    App.globalData.my_article_end = true;
                }
                
                this.renderArticles();
            }
        });
    },
    
    loadUserArticles(userId, page) {
        API.request({
            url: '/getUserArticle/' + userId + '/' + page,
            method: 'GET'
        }).then(result => {
            if (result.code === 200) {
                if (page === 1) {
                    App.globalData.my_article = result.data.list;
                } else {
                    App.globalData.my_article = App.globalData.my_article.concat(result.data.list);
                }
                
                this.renderArticles();
            }
        });
    },
    
    renderArticles() {
        const container = document.getElementById('my-article-list');
        const articles = App.globalData.my_article;
        
        if (!articles || articles.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📝</div>
                    <div class="empty-text">暂无帖子</div>
                </div>
            `;
            return;
        }
        
        container.innerHTML = articles.map(article => {
            const isAnonymous = article.isAnonymous === 1;
            const username = isAnonymous ? '匿名用户' : (article.userNickname || '用户');
            
            return `
                <div class="article-card" data-id="${article.articleId}">
                    <div class="article-header">
                        <div class="article-user-avatar">
                            <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MCIgaGVpZ2h0PSI1MCIgdmlld0JveD0iMCAwIDUwIDUwIj48Y2lyY2xlIGN4PSIyNSIgY3k9IjI1IiByPSIyNSIgZmlsbD0iIzA3YzE2MCIvPjx0ZXh0IHg9IjI1IiB5PSIzNSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIyMCIgZmlsbD0id2hpdGUiPuS4quWvhTwvdGV4dD48L3N2Zz4=" alt="">
                        </div>
                        <div class="article-user-info">
                            <div class="article-username">${username}${isAnonymous ? ' 🔒' : ''}</div>
                        </div>
                    </div>
                    <div class="article-content">${article.articleContent || ''}</div>
                    <div class="article-time">${article.createTime || ''}</div>
                    <div class="article-tags">
                        ${article.themeName ? `<span class="article-tag">#${article.themeName}</span>` : ''}
                    </div>
                </div>
            `;
        }).join('');
        
        container.querySelectorAll('.article-card').forEach(card => {
            card.addEventListener('click', () => {
                const articleId = card.dataset.id;
                Router.navigateTo('detail', { article_id: articleId });
            });
        });
    },
    
    logout() {
        App.showModal({
            title: '提示',
            content: '是否退出登录？',
            confirmText: '确定',
            onConfirm: () => {
                App.logout();
                App.showToast('已退出登录');
                setTimeout(() => {
                    Router.navigateTo('index');
                }, 500);
            }
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
