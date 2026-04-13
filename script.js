document.addEventListener('DOMContentLoaded', () => {
    
    // 1. 헤더 스크롤 배경 변화
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. 부드러운 스크롤 등장 애니메이션 (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // 한번 나타난 요소는 다시 감지하지 않음
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    // 3. 네비게이션 부드러운 스크롤 이동
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || !targetId) return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                // 네비게이션 헤더 높이(약 80px) 고려하여 오프셋 적용
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. 플로팅 카카오톡 버튼 인터랙션 (추가 옵션)
    const kakaoBtn = document.querySelector('.floating-kakao');
    if (kakaoBtn) {
        kakaoBtn.addEventListener('click', (e) => {
            // 실제 카카오톡 링크 전송 로직 구성 전 기본 클릭 방지 (데모용)
            if(kakaoBtn.getAttribute('href') === '#kakaotalk') {
                e.preventDefault();
                alert('카카오톡 채널로 연결됩니다. (실제 서비스에서는 카카오 채널 URL을 연결하세요)');
            }
        });
    }

});
