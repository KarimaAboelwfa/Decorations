let firstName = document.querySelector(".fn")
let lastName = document.querySelector(".ln")
let email = document.querySelector(".email")
let password = document.querySelector(".password")

let register_btn = document.querySelector(".sign_up")

register_btn.addEventListener("click", function (e) {
    e.preventDefault()
    if (firstName.value === "" || lastName.value === "" || email.value === "" || password.value === "") {
        alert("please fill data")
    } else {
        localStorage.setItem("firstName", firstName.value);
        localStorage.setItem("lastName", lastName.value);
        localStorage.setItem("email", email.value);
        localStorage.setItem("password", password.value);

        alert("Account Created Successfully!")

        setTimeout(() => {
            window.location = "login.html"
        }, 1500)
    }
})

