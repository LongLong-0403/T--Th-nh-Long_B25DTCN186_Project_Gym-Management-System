
const formLogin = document.getElementById("formLogin");
const emailElement = document.getElementById("email");
const passwordElement = document.getElementById("password");


const userEmailError = document.getElementById("user-email-error");
const passwordError = document.getElementById("password-error");
const error = document.getElementById("Error");

formLogin.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!emailElement.value || !passwordElement.value) {
        error.style.display = "block";
        return;
    }

    const userLocal = JSON.parse(localStorage.getItem("users")) || [];
    const adminLocal = JSON.parse(localStorage.getItem("admins"))||[]; 
    
    const findUser = userLocal.find(user =>
        user.email === emailElement.value &&
        user.password === passwordElement.value
    );

    const findAdmin = adminLocal.find(admin =>
        admin.email === emailElement.value &&
        admin.password === passwordElement.value
    );

    if (findAdmin) {
        localStorage.setItem("userLogin",JSON.stringify({
            userId: findAdmin.adminId , 
            userName : findAdmin.adminName, 
            email: findAdmin.email,
            role:findAdmin.role, 

        }))
        window.location.href = "homePage.html";
        
    } else if (findUser) {
        localStorage.setItem("userLogin",JSON.stringify({
            userId : findUser.userId , 
            userName: findUser.userName , 
            email: findUser.email , 
            role : findUser.role , 
        }))
        window.location.href = "homePage.html";
    } else {
        error.style.display = "block";
    }
});
     