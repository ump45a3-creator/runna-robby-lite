(() => {
  const charForm = document.getElementById("charForm");
  const addLoreBtn = document.getElementById("addLoreBtn");
  const loreList = document.getElementById("loreList");
  if (!charForm || !addLoreBtn || !loreList) return;

  let itemCount = 0;
  addLoreBtn.addEventListener("click", () => {
    itemCount += 1;
    const li = document.createElement("li");
    li.textContent = `로어북 항목 ${itemCount} 추가됨`;
    loreList.appendChild(li);
  });

  charForm.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("캐릭터 저장(데모): 입력 데이터가 임시 저장되었습니다.");
  });
})();
