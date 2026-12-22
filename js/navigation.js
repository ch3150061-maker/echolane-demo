// 分层导航交互逻辑
document.addEventListener('DOMContentLoaded', function() {
    const mainNavItems = document.querySelectorAll('.main-nav-item');
    const menuButton = document.querySelector('.menu-button');
    const mainNav = document.getElementById('main-nav');
    
    // 处理主导航点击事件
    mainNavItems.forEach(item => {
        const link = item.querySelector('a');
        if (link && (item.classList.contains('service') || item.classList.contains('content'))) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // 关闭其他展开的子导航
                mainNavItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('service')) {
                        otherItem.classList.remove('open');
                        otherItem.querySelector('.nav-arrow')?.classList.remove('open');
                        const subNav = otherItem.querySelector('.sub-nav');
                        if (subNav) subNav.classList.remove('open');
                    }
                    if (otherItem !== item && otherItem.classList.contains('content')) {
                        otherItem.classList.remove('open');
                        otherItem.querySelector('.nav-arrow')?.classList.remove('open');
                        const subNav = otherItem.querySelector('.sub-nav');
                        if (subNav) subNav.classList.remove('open');
                    }
                });
                
                // 切换当前项的展开状态
                const isOpen = item.classList.contains('open');
                item.classList.toggle('open');
                const arrow = item.querySelector('.nav-arrow');
                if (arrow) arrow.classList.toggle('open');
                const subNav = item.querySelector('.sub-nav');
                if (subNav) subNav.classList.toggle('open');
                
                // 如果是桌面端，点击后不跳转，只是展开子导航
                if (window.innerWidth > 480) {
                    return false;
                }
            });
        }
    });
    
    // 处理子导航点击事件
    document.querySelectorAll('.sub-nav a').forEach(link => {
        link.addEventListener('click', function(e) {
            // 移动端点击子导航后关闭子菜单
            if (window.innerWidth <= 480) {
                const parentItem = this.closest('.main-nav-item');
                if (parentItem) {
                    parentItem.classList.remove('open');
                    const arrow = parentItem.querySelector('.nav-arrow');
                    if (arrow) arrow.classList.remove('open');
                    const subNav = parentItem.querySelector('.sub-nav');
                    if (subNav) subNav.classList.remove('open');
                }
            }
            
            // 更新所有导航项的激活状态
            updateActiveNav(this.getAttribute('href'));
        });
    });
    
    // 更新导航激活状态
    function updateActiveNav(targetUrl) {
        mainNavItems.forEach(item => {
            const links = item.querySelectorAll('a');
            links.forEach(link => {
                if (link.getAttribute('href') === targetUrl) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });
        });
    }
    
    // 检测屏幕大小变化
    function checkScreenSize() {
        const isMobile = window.innerWidth <= 480;
        
        // 显示/隐藏桌面和移动端CTA按钮
        const desktopCta = document.querySelector('.header-cta-desktop');
        const mobileCta = document.querySelector('.header-cta-mobile');
        
        if (desktopCta) desktopCta.style.display = isMobile ? 'none' : 'inline-flex';
        if (mobileCta) mobileCta.style.display = isMobile ? 'inline-flex' : 'none';
        
        // 移动端自动关闭展开的子导航
        if (isMobile) {
            mainNavItems.forEach(item => {
                item.classList.remove('open');
                const arrow = item.querySelector('.nav-arrow');
                if (arrow) arrow.classList.remove('open');
                const subNav = item.querySelector('.sub-nav');
                if (subNav) subNav.classList.remove('open');
            });
        }
    }
    
    // 初始检查和窗口大小变化时检查
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    // 点击页面其他地方关闭菜单（移动端）
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.menu-button') && !event.target.closest('.main-nav')) {
            if (window.innerWidth <= 480) {
                mainNavItems.forEach(item => {
                    item.classList.remove('open');
                    const arrow = item.querySelector('.nav-arrow');
                    if (arrow) arrow.classList.remove('open');
                    const subNav = item.querySelector('.sub-nav');
                    if (subNav) subNav.classList.remove('open');
                });
            }
        }
    });
    
    // 键盘导航支持
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            mainNavItems.forEach(item => {
                item.classList.remove('open');
                const arrow = item.querySelector('.nav-arrow');
                if (arrow) arrow.classList.remove('open');
                const subNav = item.querySelector('.sub-nav');
                if (subNav) subNav.classList.remove('open');
            });
        }
    });
});