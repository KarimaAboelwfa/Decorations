let userInfo = document.querySelector(".user_info")
let userD = document.querySelector(".user")
let links = document.querySelector(".links")

if (localStorage.getItem("firstName") && localStorage.getItem("lastName")) {
    links.remove()
    userInfo.style.display = "block"
    userD.innerHTML = localStorage.getItem("firstName") + " " + localStorage.getItem("lastName")
}

let logOutBtn = document.querySelector(".logout")
logOutBtn.addEventListener("click", function () {
    localStorage.clear();
    setTimeout(() => {
        window.location = "login.html";
    }, 1500)
})