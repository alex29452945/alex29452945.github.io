/**
 * 김민수 자기소개 페이지 - Brittany Chiang 스타일
 * 인터랙션 및 애니메이션 스크립트
 */

document.addEventListener('DOMContentLoaded', function() {
    initCursorGradient();
    initNavHighlight();
    initSmoothScroll();
    initCardHover();
});

/**
 * 마우스를 따라다니는 그라데이션 효과
 */
function initCursorGradient() {
    const gradient = document.querySelector('.cursor-gradient');
    
    if (!gradient) return;
    
    document.addEventListener('mousemove', function(e) {
        // CSS 변수를 통해 마우스 위치 전달
        document.documentElement.style.setProperty('--mouse-x', e.clientX + 'px');
        document.documentElement.style.setProperty('--mouse-y', e.clientY + 'px');
    });
    
    // 마우스가 화면을 벗어나면 중앙으로 리셋
    document.addEventListener('mouseleave', function() {
        document.documentElement.style.setProperty('--mouse-x', '50%');
        document.documentElement.style.setProperty('--mouse-y', '50%');
    });
}

/**
 * 현재 스크롤 위치에 따른 네비게이션 하이라이트
 */
function initNavHighlight() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!sections.length || !navLinks.length) return;
    
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                // 모든 링크에서 active 제거
                navLinks.forEach(function(link) {
                    link.classList.remove('active');
                });
                
                // 현재 섹션에 해당하는 링크에 active 추가
                const activeLink = document.querySelector('.nav-link[href="#' + id + '"]');
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, observerOptions);
    
    sections.forEach(function(section) {
        observer.observe(section);
    });
}

/**
 * 부드러운 스크롤 네비게이션
 */
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * 카드 호버 효과 강화
 */
function initCardHover() {
    const cards = document.querySelectorAll('.experience-card, .trait-card');
    
    cards.forEach(function(card) {
        card.addEventListener('mouseenter', function() {
            // 다른 카드들 희미하게
            cards.forEach(function(otherCard) {
                if (otherCard !== card) {
                    otherCard.style.opacity = '0.5';
                }
            });
        });
        
        card.addEventListener('mouseleave', function() {
            // 모든 카드 원래대로
            cards.forEach(function(otherCard) {
                otherCard.style.opacity = '1';
            });
        });
    });
}

/**
 * 스크롤 진행률 표시 (선택적)
 */
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 2px;
        background: var(--accent);
        z-index: 100;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

/**
 * 타이핑 효과 (선택적)
 */
function typeWriter(element, text, speed) {
    if (!element) return;
    
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

/**
 * 페이지 진입 시 페이드인 애니메이션
 */
function initFadeInAnimation() {
    const elements = document.querySelectorAll('.section, .experience-card, .trait-card');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    elements.forEach(function(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// 콘솔에 메시지 출력
console.log('%c안녕하세요! 👋', 'font-size: 24px; font-weight: bold; color: #64ffda;');
console.log('%c김민수의 자기소개 페이지입니다.', 'font-size: 14px; color: #8892b0;');
console.log('%c"기술은 사람을 위해 존재한다"', 'font-size: 14px; color: #64ffda; font-style: italic;');
