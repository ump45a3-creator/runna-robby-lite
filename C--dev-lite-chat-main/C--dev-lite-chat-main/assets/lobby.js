(() => {
    const characterList = document.getElementById('characterList');
    const searchInput = document.getElementById('searchInput');
    const genreFilter = document.getElementById('genreFilter');

    if (!characterList) return;

    const characters = [
        { id: 'luna', name: '루나 위치', tag: '#판타지 #마법사', intro: '신비로운 달빛의 마법사입니다. 당신의 운명을 점쳐드릴까요?', img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1000&auto=format&fit=crop', status: 'online', genre: 'fantasy', chats: '1.2k' },
        { id: 'neon', name: '실리콘 노마드', tag: '#SF #사이버펑크', intro: '네온 사인이 가득한 도시의 뒷골목을 누비는 해커입니다.', img: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=1000&auto=format&fit=crop', status: 'offline', genre: 'cyberpunk', chats: '850' },
        { id: 'cafe', name: '카페 알바생 하린', tag: '#현대물 #일상', intro: '매일 아침 향긋한 커피와 함께 당신을 기다리고 있어요.', img: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=1000&auto=format&fit=crop', status: 'online', genre: 'modern', chats: '2.1k' }
    ];

    function resetFilters() {
        if (searchInput) searchInput.value = '';
        if (genreFilter) genreFilter.value = 'all';
        render();
    }

    function render() {
        const keyword = searchInput?.value.trim().toLowerCase() ?? '';
        const genre = genreFilter?.value ?? 'all';

        const filtered = characters.filter((item) => {
            const genreMatch = genre === 'all' ? true : item.genre === genre;
            const textMatch = keyword ? item.name.toLowerCase().includes(keyword) || item.tag.toLowerCase().includes(keyword) : true;
            return genreMatch && textMatch;
        });

        characterList.innerHTML = filtered
            .map((item) => `
                <article class="card">
                    <div style="height: 380px; overflow: hidden; border-radius: 12px; margin-bottom: 1.5rem;">
                        <img src="${item.img}" alt="${item.name}" class="card-img" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s;">
                    </div>
                    <div class="card-body">
                        <span class="card-tag">${item.tag}</span>
                        <h3 style="margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.75rem;">
                            ${item.name} 
                            <span class="status-dot" style="background: ${item.status === 'online' ? 'var(--success)' : '#444'}; box-shadow: ${item.status === 'online' ? '0 0 10px var(--success)' : 'none'};"></span>
                        </h3>
                        <p class="muted" style="font-size: 0.9rem; margin-bottom: 1.5rem; height: 3em; overflow: hidden;">${item.intro}</p>
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <span style="font-size: 0.85rem; color: var(--accent);">진행 중인 대화 ${item.chats}</span>
                            <a href="chat.html?id=${item.id}" class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.85rem;">${item.genre === 'cyberpunk' ? '임무 수행' : '대화 시작'}</a>
                        </div>
                    </div>
                </article>
            `)
            .join('');

        if (!filtered.length) {
            characterList.innerHTML = `
                <div class="panel" style="grid-column: 1 / -1; text-align: center; padding: 6rem 2rem; border-style: dashed; border-width: 2px;">
                    <div style="font-size: 3rem; margin-bottom: 1.5rem; opacity: 0.5;">🔍</div>
                    <p class="muted" style="font-size: 1.1rem; margin-bottom: 2rem;">검색 조건에 맞는 캐릭터를 찾을 수 없습니다.</p>
                    <button class="btn btn-primary" id="inlineResetBtn" style="padding: 0.8rem 2.5rem;">필터 초기화</button>
                </div>
            `;
            document.getElementById('inlineResetBtn')?.addEventListener('click', resetFilters);
        }
    }

    searchInput?.addEventListener('input', render);
    genreFilter?.addEventListener('change', render);

    render();
})();
