export function setupFormSubmit({ charForm }) {
    if (!charForm) return;

    charForm.addEventListener("submit", (event) => {
        event.preventDefault();
        alert("캐릭터 저장(데모): 입력 데이터가 임시 저장되었습니다.");
    });
}
