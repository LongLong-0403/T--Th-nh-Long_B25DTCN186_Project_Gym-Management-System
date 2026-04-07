const admins = [{
    adminId: Date.now() + Math.random(),
    adminName: "TaThanhLong_Sacho",
    email: "longita232@gmail.com",
    password: "12345678",
    role: "admin",
    dateNow: new Date().toLocaleString()
},
{
    adminId: Date.now() + Math.random(),
    adminName: "ロン",
    email: "longita222@gmail.com",
    password: "12341234",
    role: "admin",
    dateNow: new Date().toLocaleString()
}
];
localStorage.setItem("admins", JSON.stringify(admins));


const formRegister = document.getElementById("formRegister");
const userName = document.getElementById("user-name");
const emailName = document.getElementById("user-email");
const passwordUser = document.getElementById("user-password");
const conPasswordUser = document.getElementById("user-confirm-password");


const userNameError = document.getElementById("user-name-error");
const userEmailError = document.getElementById("user-email-error");
const passwordError = document.getElementById("password-error");
const conPasswordError = document.getElementById("conPassword-error");

const adminLocal = JSON.parse(localStorage.getItem("admins")) || [];
const userLocal = JSON.parse(localStorage.getItem("users")) || [];

function validateEmail(email) {
    return String(email)
        .toLowerCase()
        .match(
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        );
};


formRegister.addEventListener("submit", function (event) {
    event.preventDefault();

    const checkUserEmail = userLocal.findIndex(user => user.email == emailName.value);
    const checkAdminEmail = adminLocal.findIndex(admin => admin.email == emailName.value);

    if (!userName.value) {
        userNameError.style.display = "block";
    } else {
        userNameError.style.display = "none";
    };
    if (!emailName.value) {
        userEmailError.style.display = "block";
    } else {
        userEmailError.style.display = "none";
        if (!validateEmail(emailName.value)) {
            userEmailError.style.display = "block";
            userEmailError.innerHTML = "Email không đúng định dạng abc123@gmail.com";
        } else {
            if (checkUserEmail != -1 || checkAdminEmail != -1) {
                userEmailError.style.display = "block";
                userEmailError.innerHTML = "Email đã tồn tại (user hoặc admin)";
            }
        }
    };

    if (!passwordUser.value) {
        passwordError.style.display = "block";
    } else if (passwordUser.value.length < 8) {
        passwordError.innerHTML = "Mật khẩu tối thiểu là 8 ký tự";
        passwordError.style.display = "block";
        return;
    } else {
        passwordError.style.display = "none";
    };


    if (!conPasswordUser.value) {
        conPasswordError.style.display = "block";
    } else {
        conPasswordError.style.display = "none";
        if (passwordUser.value !== conPasswordUser.value) {
            conPasswordError.style.display = "block";
            conPasswordError.innerHTML = "Mật khẩu không trùng khớp";
        }
    };


    if (userName.value && emailName.value &&
        passwordUser.value &&
        conPasswordUser.value &&
        passwordUser.value === conPasswordUser.value &&
        validateEmail(emailName.value) && checkUserEmail == -1 && checkAdminEmail == -1) {
        // lấy dữ liệu từ form gộp thành đối tượng 
        const user = {
            userId: Date.now(),
            userName: userName.value,
            email: emailName.value,
            password: passwordUser.value,
            role: "user",
            dateNow: new Date().toLocaleString()
        };
        userLocal.push(user);
        localStorage.setItem("users", JSON.stringify(userLocal));

        setTimeout(function () {

            window.location.href = "login.html";

        }, 2000);
        showToast(successMsg);

    }

});
let toastBox = document.getElementById("toastBox");
let successMsg = "✅ĐĂNG KÝ TÀI KHOẢN THÀNH CÔNG !!!!";

function showToast(msg) {
    let toast = document.createElement('div');  // tạo thẻ div mới để chứa nội dung hiển thị 
    toast.classList.add('toast'); // thêm class toast để css nội dung hiển thị 
    toast.innerHTML = msg; // gán nội dung thông báo vào thẻ div 
    toastBox.appendChild(toast);  // Thêm thẻ toast vào trong phần tử toastBox (vùng chứa các thông báo)

    setTimeout(() => { // set khoảng thời gian để biến mất thông báo 
        toast.remove(); // Xóa thông báo khỏi giao diện
    }, 2000); // thời gian hiển thị là 1s 
}



