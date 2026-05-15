(() => {
    // 1. 캐릭터 데이터베이스 (로비와 동기화)
    const characterDb = {
        'luna': {
            name: '루나 위치 (Luna Witch)',
            avatar: 'assets/images/luna_witch.png',
            persona: '마법 아카데미의 우수생이자 츤데레 성격. 주인공에게는 차가운 척하지만 사실은 그를 가장 많이 걱정하고 있습니다.',
            firstMsg: '흥, 또 왔네? 오늘은 무슨 일로 말을 거는 거야?',
            lore: [
                { title: '은하수 지팡이', content: '루나가 가장 아끼는 지팡이. 별의 조각이 박혀 있어 강력한 마법을 창조합니다.' },
                { title: '금지된 도서관', content: '아카데미 지하에 숨겨진 비밀 장소. 루나가 몰래 연구를 진행하는 곳입니다.' }
            ]
        },
        'nova': {
            name: '노바 (Nova)',
            avatar: 'assets/images/nova.png',
            persona: '사이버펑크 도시의 전설적인 해결사. 말수가 적고 냉철하며, 자신의 검과 동료의 신뢰만을 믿습니다.',
            firstMsg: '도시의 소음이 그쳤군. 무슨 용건인가?',
            lore: [
                { title: '사이온 시스템', content: '노바의 신체에 이식된 신경망. 반응 속도를 비약적으로 높여줍니다.' },
                { title: '플라즈마 커터', content: '모든 것을 베어버릴 수 있는 노바의 주무기입니다.' }
            ]
        }
    };

    // 2. DOM 요소 참조
    const chatHistory = document.getElementById('chatHistory');
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');
    const charName = document.getElementById('charName');
    const charAvatar = document.getElementById('charAvatar');
    const charPersona = document.getElementById('charPersona');
    const activeLore = document.getElementById('activeLore');
    const typingIndicator = document.getElementById('typingArea');

    // 3. 페이지 초기화 (URL 파라미터 기반)
    const urlParams = new URLSearchParams(window.location.search);
    const charId = urlParams.get('id') || 'luna';
    const character = characterDb[charId] || characterDb['luna'];

    function init() {
        if (charName) charName.textContent = character.name;
        if (charAvatar) charAvatar.src = character.avatar;
        if (charPersona) charPersona.textContent = character.persona;
        
        // 첫 메시지 설정
        if (chatHistory) {
            chatHistory.innerHTML = `<div class="message bot">${character.firstMsg}</div>`;
        }

        // 관련 로어북 로드
        if (activeLore) {
            activeLore.innerHTML = character.lore.map(item => `
                <div class="card" style="padding: 1rem; background: rgba(0,0,0,0.2); font-size: 0.85rem;">
                    <strong style="color: var(--primary);">${item.title}</strong>
                    <p class="muted" style="margin-top: 0.5rem;">${item.content}</p>
                </div>
            `).join('');
        }
    }

    // 4. 메시지 전송 및 응답 로직
    function addMessage(text, role) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${role}`;
        msgDiv.textContent = text;
        chatHistory.appendChild(msgDiv);
        
        // 스크롤 하단 이동
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }

    function handleSend() {
        const text = userInput.value.trim();
        if (!text) return;

        addMessage(text, 'user');
        userInput.value = '';

        // 캐릭터 응답 시뮬레이션
        if (typingIndicator) typingIndicator.style.display = 'block';
        chatHistory.scrollTop = chatHistory.scrollHeight;

        setTimeout(() => {
            if (typingIndicator) typingIndicator.style.display = 'none';
            
            let response = '흥미로운 말이군요. 더 들려주실 수 있나요?';
            if (charId === 'luna') response = '아, 진짜... 그런 건 나한테 물어보지 말라고! (하지만 얼굴이 살짝 붉어집니다)';
            if (charId === 'nova') response = '그 정보는 가치가 있군. 계속해라.';

            addMessage(response, 'bot');
        }, 1500 + Math.random() * 1000);
    }

    // 5. 이벤트 리스너
    sendBtn?.addEventListener('click', handleSend);
    userInput?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    });

    // 텍스트영역 자동 높이 조정
    userInput?.addEventListener('input', () => {
        userInput.style.height = 'auto';
        userInput.style.height = (userInput.scrollHeight) + 'px';
    });

    init();
})();
