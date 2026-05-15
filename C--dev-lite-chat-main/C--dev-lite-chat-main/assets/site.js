/**
 * LunaLobby Site Scripts
 * 문서를 동적으로 제어하고 사용자 인터랙션을 담당합니다.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. 하단 카피라이트 연도 자동 업데이트
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // 2. 내비게이션 버튼 애니메이션 (Staggered Load)
    // 2. 내비게이션 버튼 애니메이션 (Staggered Load)
    const navButtons = document.querySelectorAll('.nav-button-group .btn');
    navButtons.forEach((btn, index) => {
        btn.style.opacity = '0';
        btn.style.transform = 'translateY(20px)';
        setTimeout(() => {
            btn.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            btn.style.opacity = '1';
            btn.style.transform = 'translateY(0)';
        }, 100 * index);
    });

    console.log('LunaLobby: Portal ready.');
});