const API = {
    baseUrl: 'http://localhost:8082/wx',
    
    async request(options) {
        const { url, method = 'GET', data = null, showLoading = false } = options;
        
        if (showLoading) {
            App.showLoading('加载中...');
        }
        
        try {
            const token = localStorage.getItem('token');
            const headers = {
                'Content-Type': 'application/json'
            };
            
            if (token) {
                headers['authorization'] = token;
            }
            
            const config = {
                method: method,
                headers: headers
            };
            
            if (data && method !== 'GET') {
                config.body = JSON.stringify(data);
            }
            
            let fullUrl = this.baseUrl + url;
            if (data && method === 'GET') {
                const params = Object.keys(data)
                    .map(key => `${key}=${encodeURIComponent(data[key])}`)
                    .join('&');
                fullUrl += `?${params}`;
            }
            
            const response = await fetch(fullUrl, config);
            const result = await response.json();
            
            if (showLoading) {
                App.hideLoading();
            }
            
            return result;
        } catch (error) {
            if (showLoading) {
                App.hideLoading();
            }
            console.error('API请求错误:', error);
            App.showToast('网络请求失败');
            return { code: -1, msg: '网络请求失败' };
        }
    },
    
    async getAllTheme() {
        return this.request({
            url: '/api/getAllTheme',
            method: 'GET'
        });
    },
    
    async getNewArticle(page = 1) {
        return this.request({
            url: '/api/getNewArticle/' + page,
            method: 'GET'
        });
    },
    
    async getAllLikeArticle(page = 1) {
        return this.request({
            url: '/api/getAllLikeArticle/' + page,
            method: 'GET'
        });
    },
    
    async getNewArticleById(articleId) {
        return this.request({
            url: '/api/getNewArticleById/' + articleId,
            method: 'GET'
        });
    },
    
    async getCommentById(articleId) {
        return this.request({
            url: '/getCommentById/' + articleId,
            method: 'GET'
        });
    },
    
    async getReplayContent(commentId) {
        return this.request({
            url: '/getReplayContent/' + commentId,
            method: 'GET'
        });
    },
    
    async saveArticle(data) {
        return this.request({
            url: '/saveArticle/',
            method: 'POST',
            data: data,
            showLoading: true
        });
    },
    
    async saveComment(data) {
        return this.request({
            url: '/saveComment',
            method: 'POST',
            data: data,
            showLoading: true
        });
    },
    
    async saveReplay(data) {
        return this.request({
            url: '/saveReplay',
            method: 'POST',
            data: data,
            showLoading: true
        });
    },
    
    async likeArticle(articleId) {
        return this.request({
            url: '/likeArticle/' + articleId,
            method: 'POST'
        });
    },
    
    async checkIsLike(articleId) {
        return this.request({
            url: '/checkIsLike/' + articleId,
            method: 'GET'
        });
    },
    
    async getUserInfoById(userId) {
        return this.request({
            url: '/getUserInfoById/' + userId,
            method: 'GET'
        });
    },
    
    async getNoticeMessage(page = 1) {
        return this.request({
            url: '/getNoticeMessage/' + page,
            method: 'GET'
        });
    },
    
    async getSwiperMessage() {
        return this.request({
            url: '/api/getSwiperMessage',
            method: 'GET'
        });
    }
};
