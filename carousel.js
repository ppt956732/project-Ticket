(function () {
    const root = document.querySelector('.carousel');
    const track = root.querySelector('.slides');
    const slides = [...root.querySelectorAll('.slide')];
    const prev = root.querySelector('.prev');
    const next = root.querySelector('.next');
    const dots = root.querySelector('.dots');

    const AUTOPLAY = true;   // 自動播放開關
    const INTERVAL = 3000;   // 播放間隔 (毫秒)
    let timer = null;
    let i = 0;               // 目前索引

    // 建立圓點
    slides.forEach((_, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('role', 'tab');
        b.setAttribute('aria-label', `第 ${idx + 1} 張`);
        b.addEventListener('click', () => go(idx));
        dots.appendChild(b);
    });

    // 切換到指定張
    function go(n) {
        i = (n + slides.length) % slides.length;
        const x = i * root.clientWidth;
        track.scrollTo({ left: x, behavior: 'smooth' });
        render();
        restartAutoplay();
    }

    // 更新圓點
    function render() {
        [...dots.children].forEach((d, idx) =>
            d.setAttribute('aria-selected', String(idx === i))
        );
    }

    // 手動滑動時更新索引
    track.addEventListener('scroll', throttle(() => {
        const w = root.clientWidth || 1;
        i = Math.round(track.scrollLeft / w);
        render();
    }, 120));

    // 上一張/下一張
    prev.addEventListener('click', () => go(i - 1));
    next.addEventListener('click', () => go(i + 1));

    // 鍵盤控制
    root.tabIndex = 0;
    root.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') go(i - 1);
        if (e.key === 'ArrowRight') go(i + 1);
    });

    // 視窗大小變更時維持貼齊
    new ResizeObserver(() => go(i)).observe(root);

    // 自動播放控制
    function startAutoplay() {
        if (!AUTOPLAY) return;
        stopAutoplay();
        timer = setInterval(() => go(i + 1), INTERVAL);
    }
    function stopAutoplay() {
        if (timer) { clearInterval(timer); timer = null; }
    }
    function restartAutoplay() { stopAutoplay(); startAutoplay(); }

    root.addEventListener('mouseenter', stopAutoplay);
    root.addEventListener('mouseleave', startAutoplay);

    // 簡易節流
    function throttle(fn, wait) {
        let t = 0;
        return (...args) => {
            const now = Date.now();
            if (now - t > wait) { t = now; fn.apply(null, args); }
        };
    }

    // 初始化
    render();
    startAutoplay();
})();
   
