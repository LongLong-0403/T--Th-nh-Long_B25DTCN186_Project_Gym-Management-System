const userLogin = JSON.parse(localStorage.getItem("userLogin"));
if (!userLogin) {
    window.location.href = "login.html";
}

const displayName = document.getElementById("displayName");
const nameUserLogin = document.getElementById("nameUserLogin");

if (userLogin.role === "admin") {
    document.getElementById("adminPage").style.display = "block";
    document.getElementById("homePage").style.display = "none";

    displayName.style.display = "block";
    nameUserLogin.innerText =userLogin.userName || "Admin";

} else {
    document.getElementById("homePage").style.display = "block";
    document.getElementById("bookingPage").style.display = "block";

    displayName.style.display = "block";
    nameUserLogin.innerText = userLogin.userName || "User";
}


function confirmLogout(event) {
    event.preventDefault();
    document.getElementById("card-confirm").style.display = "block";
}
function cancel(event) {
    event.preventDefault();
    document.getElementById("card-confirm").style.display = "none";
}
function logout(event) {
    event.preventDefault();
    localStorage.removeItem("userLogin");
    window.location.href = "login.html";
}


const service = JSON.parse(localStorage.getItem("service")) || [];
function renderPoster() {
    let html = "";
    for (let i = 0; i < service.length; i++) {
        html += `
            <div class="box">
                <img src="${service[i].img}" width="80">
                <div class="left">
                    <h5>${service[i].class}</h5>
                    <p>${service[i].describe}</p>
                    <button onclick="bookingPage()">Đặt lịch</button>
                </div>
            </div>
        `;
    }
    document.getElementById("section-two").innerHTML += `
        <div class="container">${html}</div>
    `;
}
renderPoster();

function bookingPage() {
    window.location.href = "bookingPage.html";
}