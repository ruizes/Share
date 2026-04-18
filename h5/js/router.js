const Router = {
    currentPage: 'index',
    params: {},
    history: [],
    
    navigateTo(page, params = {}) {
        this.history.push({ page: this.currentPage, params: { ...this.params } });
        this.currentPage = page;
        this.params = params;
        this.render();
        window.scrollTo(0, 0);
    },
    
    navigateBack() {
        if (this.history.length > 0) {
            const prev = this.history.pop();
            this.currentPage = prev.page;
            this.params = prev.params;
            this.render();
            window.scrollTo(0, 0);
        }
    },
    
    render() {
        const pages = document.querySelectorAll('.page');
        pages.forEach(page => page.classList.remove('active'));
        
        const targetPage = document.getElementById('page-' + this.currentPage);
        if (targetPage) {
            targetPage.classList.add('active');
        }
        
        const pageObjects = {
            'index': PageIndex,
            'detail': PageDetail,
            'add': PageAdd,
            'login': PageLogin,
            'me': PageMe
        };
        
        const pageObj = pageObjects[this.currentPage];
        if (pageObj && typeof pageObj.init === 'function') {
            pageObj.init.call(pageObj, this.params);
        }
    }
};
