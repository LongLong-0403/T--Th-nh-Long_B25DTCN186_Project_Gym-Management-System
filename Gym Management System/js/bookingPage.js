
const schedules = JSON.parse(localStorage.getItem("schedules")) || []; 
const userLogin = JSON.parse(localStorage.getItem("userLogin"));
if (!userLogin) {
    window.location.href = "login.html";
}
const idUser = userLogin.userId;

let currentPage = 1;
const totalPerPage = 5;
function renderSchedule(schedules) { 
    let str = "";
    const start = (currentPage - 1) * totalPerPage; 
    const end = start + totalPerPage; 
    const pageData = schedules.slice(start, end); 
    for (let i = 0; i < pageData.length; i++) {
        str += `<tr>
                            <td>${pageData[i].class}</td>
                            <td>${pageData[i].date}</td>
                            <td>${pageData[i].time}</td>
                            <td>${pageData[i].name}</td>
                            <td>${pageData[i].email}</td>
                            <td style="display: flex; ">
                                <button style="color: blue;" onclick="updateSchedule(${pageData[i].id})"" >Sửa</button>
                                <button style="color: red; margin-left: 10px;" onclick="confirmLogout(event)">Xóa</button>
                            </td>
                        </tr> 
                 <div class="card-confirm" id="card-confirm"> 
                 <h5>XÁC NHẬN XÓA</h5>       
                <h6>Bạn có chắc chắn muốn xóa dịch vụ này?</h6>
                <div class="box">
                    <button class="btn1" id="btn1" onclick="deleteSchedule(${pageData[i].id})">Xóa</button>
                    <button class="btn2" onclick="cancelDelete(event)" id="btn2">Hủy</button>
                </div>
            </div>`;
    };
    document.getElementById("tbody-text").innerHTML = str;
    renderPagination(schedules);
};


renderSchedule(getUserSchedules());

function renderPagination(schedules) {
    const totalPage = Math.ceil(schedules.length / totalPerPage);
    const container = document.getElementById("pagination-container");
    let html = `<ul class="pagination-list">`;

    // // Prev
    // html += `<li class="page-item ${currentPage == 1 ? 'disabled' : ''}" 
    //     onclick="changePage(${currentPage - 1})">«</li>`;

    // Số trang
    for (let i = 1; i <= totalPage; i++) {
        html += `<li class="page-item ${i == currentPage ? 'active' : ''}" 
            onclick="changePage(${i})">${i}</li>`;
    }

    // // Next
    // html += `<li class="page-item ${currentPage == totalPage ? 'disabled' : ''}" 
    //     onclick="changePage(${currentPage + 1})">»</li>`;

    html += `</ul>`;
    container.innerHTML = html;
}

function changePage(page) {
    const schedules = getUserSchedules();
    const totalPage = Math.ceil(schedules.length / totalPerPage);
    if (page < 1 || page > totalPage) return;
    currentPage = page;
    renderSchedule(schedules);

}


function getClassNames() {
    const data = JSON.parse(localStorage.getItem("classNames")) || [];

    return [...new Set(data.map(item => item.classArr))];
}
function renderClassOptions() {
    const select = document.getElementById("class-name");
    const classList = getClassNames();

    let html = `<option value="" disabled selected>Chọn lớp học</option>`;

    for (let i = 0; i < classList.length; i++) {
        html += `<option value="${classList[i]}">${classList[i]}</option>`;
    }

    select.innerHTML = html;
}
renderClassOptions();

 
function scheduleBooking() {
    document.getElementById("card").style.display = "block";

    editId = null;

    document.getElementById("form-title").innerText = "Đặt lịch";
    document.getElementById("submit-btn").innerText = "Thêm";

    // reset input luôn cho sạch
    document.getElementById("class-name").value = "";
    document.getElementById("date").value = "";
    document.getElementById("time").value = "";

}
function cancel() {
    document.getElementById("card").style.display = "none";
}
//////////////////////////////////////////////////////////////////
function addSchedule() {  
    let schedules = JSON.parse(localStorage.getItem("schedules")) || [];
    const userLocal = JSON.parse(localStorage.getItem("users")) || [];

    const className = document.getElementById("class-name").value; // lấy dữ liệu lớp học 
    const date = document.getElementById("date").value; // lấy ngày học dự kiến 
    const time = document.getElementById("time").value; // lấy thời gian học 

    const today = new Date();
    const selectedDate = new Date(date);

    if (!className || !date || !time) {
        document.getElementById("error").style.display = "block";
        return;
    }
    // reset giờ để so sánh với time hiện tại 
    today.setHours(0, 0, 0, 0);
    selectedDate.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        document.getElementById("error").innerText = "Không được chọn ngày trong quá khứ!";
        document.getElementById("error").style.display = "block";
        return;
    }

    document.getElementById("error").style.display = "none";

    const isDuplicate = schedules.some(schedule =>
        schedule.userId === idUser &&
        schedule.class === className &&
        schedule.date === date &&
        schedule.time === time
    );

    if (isDuplicate) {
        document.getElementById("error").innerText = "Lịch đã tồn tại!";
        document.getElementById("error").style.display = "block";
        return;
    }

    if (editId) {
        schedules = schedules.map(item => {
            if (item.id === editId) {
                return { ...item, class: className, date, time };
            }
            return item;
        });
        editId = null;
    } else {
        schedules.push({
            id: Date.now() + Math.random(),
            class: className,
            date: date,
            time: time,
            name: userLogin?.userName || "Ẩn danh",
            email: userLogin?.email || "Không có",
            userId: idUser

        });
    }

    localStorage.setItem("schedules", JSON.stringify(schedules));


    renderSchedule(getUserSchedules());

    document.getElementById("card").style.display = "none";

    document.getElementById("class-name").value = "";
    document.getElementById("date").value = "";
    document.getElementById("time").value = "";
}

///////////////////////////////////
function confirmLogout(event) {
    event.preventDefault();

    document.getElementById("card-confirm").style.display = "block";
}
function cancelDelete(event) {
    event.preventDefault();
    document.getElementById("card-confirm").style.display = "none";
}
function deleteSchedule(id) {
    const schedules = JSON.parse(localStorage.getItem("schedules")) || [];
    let newSchedules = schedules.filter(schedule => schedule.id !== id);

    localStorage.setItem("schedules", JSON.stringify(newSchedules));

    renderSchedule(getUserSchedules());
    return;
}
///////////////////////////////////

///////////////////////////////////
let editId = null;
function updateSchedule(id) {
    // mở form
    document.getElementById("card").style.display = "block";

    let schedules = JSON.parse(localStorage.getItem("schedules")) || [];
    let schedule = schedules.find(item => item.id == id);

    document.getElementById("class-name").value = schedule.class;
    document.getElementById("date").value = schedule.date;
    document.getElementById("time").value = schedule.time;

    
    document.getElementById("form-title").innerText = "Sửa lịch";
    document.getElementById("submit-btn").innerText = "Sửa";

    
    editId = id;
}
///////////////////////////////////
function getUserSchedules() {
    const schedules = JSON.parse(localStorage.getItem("schedules")) || [];
    const userLogin = JSON.parse(localStorage.getItem("userLogin")) || {};
    const idUser = userLogin.userId;

    return schedules.filter(item => item.userId == idUser);
}

