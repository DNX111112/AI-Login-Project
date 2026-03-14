// Користувачі з паролями
const users = {
    "maksimka": "1234",
    "dnx": "1234",
    "bob": "1234",
    "andry": "1234",
    "valerka228": "1234",
    "mrbist": "1234"
};

// Логін на login.html
function checkLogin() {
    const username = document.getElementById("username").value.trim().toLowerCase();
    const password = document.getElementById("password").value.trim();

    if(username === "" || password === ""){
        showPopup("Заповніть усі поля");
        return false;
    }

    if(users[username] && users[username] === password){
        // Зберігаємо стан зареєстрованого користувача
        localStorage.setItem("isRegistered", "true");
        window.location.href = "success.html";
    } else {
        showPopup("Неправильний логін або пароль");
    }
}

// Спливаюче повідомлення
function showPopup(message){
    const popup = document.getElementById("toast-popup");
    popup.innerText = message;
    popup.classList.add("show");

    setTimeout(()=>{
        popup.classList.remove("show");
    }, 3000);
}

// Для index.html
let isRegistered = localStorage.getItem("isRegistered") === "true";

function showMore(button){
    const card = button.parentElement;
    const fullInfo = card.querySelector('.full-info');

    if(!isRegistered){
        showPopup("Щоб дізнатися більше, зареєструйтеся");
        return;
    }

    fullInfo.style.display = fullInfo.style.display === "none" ? "block" : "none";
}