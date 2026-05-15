// --- Firebase Auth Logic for LunaLobby ---
// NOTE: To make this work, you need to create a project in Firebase Console (https://console.firebase.google.com/)
// and paste your configuration below.

/*
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};
*/

// For demonstration, we'll use a mock flow until Firebase is configured.
document.addEventListener('DOMContentLoaded', () => {
    const googleLoginBtn = document.getElementById('googleLogin');
    const githubLoginBtn = document.getElementById('githubLogin');

    if (googleLoginBtn) {
        googleLoginBtn.addEventListener('click', () => {
            console.log('Google Login Initiated');
            // Firebase implementation would look like:
            // const provider = new firebase.auth.GoogleAuthProvider();
            // firebase.auth().signInWithPopup(provider)...
            handleSocialLogin('Google');
        });
    }

    if (githubLoginBtn) {
        githubLoginBtn.addEventListener('click', () => {
            console.log('GitHub Login Initiated');
            // Firebase implementation would look like:
            // const provider = new firebase.auth.GithubAuthProvider();
            // firebase.auth().signInWithPopup(provider)...
            handleSocialLogin('GitHub');
        });
    }

    function handleSocialLogin(provider) {
        const btn = document.querySelector(`.${provider.toLowerCase()}`);
        btn.innerHTML = `<span class="spinner"></span> ${provider} 연결 중...`;
        btn.disabled = true;

        // Mocking the delay of OAuth
        setTimeout(() => {
            alert(`${provider} 계정과 성공적으로 연결되었습니다!`);
            // Redirect to lobby or index

        }, 1500);
    }
});
