document.addEventListener('DOMContentLoaded', () => {
    // スクロール時のフェードインアニメーション設定
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2 // 要素が20%見えたらアニメーション発火
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // 一度表示されたら監視を解除したい場合は以下を有効化
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // .fade-in クラスが含まれる要素をすべて見つけて監視対象にする
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => {
        observer.observe(el);
    });
    
    // 最初の要素（ヒーローセクション）は少し遅れて即座に表示
    setTimeout(() => {
        const hero = document.querySelector('.hero-content');
        if (hero) {
            hero.classList.add('visible');
        }
    }, 100);
});
