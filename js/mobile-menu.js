// 移动端菜单交互
document.addEventListener('DOMContentLoaded', function() {
    const menuButton = document.querySelector('.menu-button');
    const mainNav = document.getElementById('main-nav');
    
    // 点击菜单按钮切换导航菜单
    if (menuButton && mainNav) {
        menuButton.addEventListener('click', function() {
            mainNav.classList.toggle('open');
        });
    }
    
    // 点击页面其他地方关闭菜单
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.menu-button') && !event.target.closest('.main-nav')) {
            mainNav.classList.remove('open');
        }
    });
    
    // 检测屏幕大小变化
    function checkScreenSize() {
        const isMobile = window.innerWidth <= 480;
        
        // 显示/隐藏桌面和移动端CTA按钮
        const desktopCta = document.querySelector('.header-cta-desktop');
        const mobileCta = document.querySelector('.header-cta-mobile');
        
        if (desktopCta) desktopCta.style.display = isMobile ? 'none' : 'inline-flex';
        if (mobileCta) mobileCta.style.display = isMobile ? 'inline-flex' : 'none';
        
        // 关闭移动端菜单
        if (mainNav && mainNav.classList.contains('open') && !isMobile) {
            mainNav.classList.remove('open');
        }
    }
    
    // 初始检查和窗口大小变化时检查
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
});