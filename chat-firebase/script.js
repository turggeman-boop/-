// **שנה כאן ל-Firebase config שלך**
const firebaseConfig = {
    apiKey: "API_KEY",
    authDomain: "PROJECT_ID.firebaseapp.com",
    databaseURL: "https://PROJECT_ID-default-rtdb.firebaseio.com",
    projectId: "PROJECT_ID",
    storageBucket: "PROJECT_ID.appspot.com",
    messagingSenderId: "SENDER_ID",
    appId: "APP_ID"
};

// אתחול Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.database();
const chatBox = document.getElementById('chat-box');
const input = document.getElementById('msg-input');

// קבלת הודעות בזמן אמת
db.ref('messages').on('child_added', snapshot => {
    const msg = document.createElement('div');
    msg.textContent = snapshot.val();
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
});

function sendMessage() {
    const text = input.value.trim();
    if(text !== '') {
        db.ref('messages').push(text);
        input.value = '';
    }
}

// שלח על Enter
input.addEventListener('keypress', (e) => {
    if(e.key === 'Enter') sendMessage();
});
