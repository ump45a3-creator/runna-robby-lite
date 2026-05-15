export function setupLorebook({ addLoreBtn, loreList }) {
    if (!addLoreBtn || !loreList) return;

    let itemCount = 0;
    addLoreBtn.addEventListener("click", () => {
        itemCount += 1;
        const li = document.createElement("li");
        li.textContent = `로어북 항목 ${itemCount} 추가됨`;
        loreList.appendChild(li);
    });
}
