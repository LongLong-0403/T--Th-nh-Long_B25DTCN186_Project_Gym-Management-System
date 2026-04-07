const userLogin = JSON.parse(localStorage.getItem("userLogin"));

if (!userLogin) {
    window.location.href = "login.html";
}

const admins = JSON.parse(localStorage.getItem("admins")) || [];
const schedules = JSON.parse(localStorage.getItem("schedules")) || [];

let currentPage = 1;
let totalPerPage = 5;
function renderUser(schedules) {
    let strUser = ""; 
    const start = (currentPage - 1) * totalPerPage;
    const end = start + totalPerPage;
    const pageData = schedules.slice(start, end);

    for (let i = 0; i < pageData.length; i++) {
        strUser += `<tr>
            <td>${pageData[i].class}</td>
            <td>${pageData[i].date}</td>
            <td>${pageData[i].time}</td>
            <td>${pageData[i].name}</td>
            <td>${pageData[i].email}</td>
            <td style="display: flex; ">
              <button style="color: blue;" onclick="editSchedules(${pageData[i].id})">Sửa</button>
              <button style="color: red; margin-left: 10px;" onclick="showDelete(${pageData[i].id})">Xóa</button>
            </td>
          </tr>
          
           
                
           `;
    }
    document.getElementById("tbody-text").innerHTML = strUser;
    renderPagination(schedules);
}
let filteredData = JSON.parse(localStorage.getItem("schedules")) || [];
filteredData = schedules;
renderUser(filteredData);

function renderPagination(schedules) {
    const totalPage = Math.ceil(schedules.length / totalPerPage);
    const container = document.getElementById("pagination-container");

    let html = `<ul class="pagination-list">`;
    // Prev
    // html += `<li class="page-item ${currentPage == 1 ? 'disabled' : ''}" 
    //     onclick="changePage(${currentPage - 1})">«</li>`;

    // Số trang
    for (let i = 1; i <= totalPage; i++) {
        html += `<li class="page-item ${i == currentPage ? 'active' : ''}" 
            onclick="changePage(${i})">${i}</li>`;
    }

    // Next
    // html += `<li class="page-item ${currentPage == totalPage ? 'disabled' : ''}" 
    //     onclick="changePage(${currentPage + 1})">»</li>`;

    html += `</ul>`;
    container.innerHTML = html;

}

function changePage(page) {
    const totalPage = Math.ceil(filteredData.length / totalPerPage);

    if (page < 1 || page > totalPage) return;

    currentPage = page;
    renderUser(filteredData);
}
///////////////////////////////////

const classNames = JSON.parse(localStorage.getItem("classNames")) || [];
const result = [...new Set(classNames.map(item => item.classArr))];

function renderTotal() {
    const classNames = JSON.parse(localStorage.getItem("classNames")) || [];

    const uniqueClasses = [...new Set(classNames.map(item => item.classArr))];

    let html = "";

    uniqueClasses.forEach(cls => {
        html += `
        <div class="total">
            <h2>Tổng số lịch ${cls}</h2>
            <p style="color: #2563EB; font-size: 20px;" id="total_${cls}">0</p>
        </div>`;
    });

    document.getElementById("total_all").innerHTML = html;
}

function updateTotalUI() {
    const counts = countClass();
    for (let i in counts) {
        const element = document.getElementById(`total_${i}`);
        if (element) {
            element.innerText = counts[i];
        }
    }
}


renderTotal();
updateTotalUI();
///////////////////////////////////
function countClass() {
    const schedules = JSON.parse(localStorage.getItem("schedules")) || [];
    return schedules.reduce((acc, item) => {
        const cls = item.class;
        acc[cls] = (acc[cls] || 0) + 1;
        return acc;
    }, {});
}

const resultCount = countClass();
///////////////////////////////////



///////////////////////////////////
function renderChart() {
    let ctx = document.getElementById("myChart").getContext("2d");

    const counts = countClass();

    const labels = Object.keys(counts);

    const data = Object.values(counts);

    new Chart(ctx, {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Số lượng lịch đặt",
                data: data,
                backgroundColor: [
                    "#93C5FD",
                    "#86EFAC",
                    "#C4B5FD",
                    "#F59E0B",
                    "#9333EA",
                    "#0EA5E9"
                ],
            }]
        },
    });
}
renderChart();

///////////////////////////////////
function renderClassFilter() {
    const classNames = JSON.parse(localStorage.getItem("classNames")) || [];
    const select = document.getElementById("filter-class");

    const uniqueClasses = [...new Set(classNames.map(item => item.classArr))];
    let html = `<option value="Tất cả">Tất cả</option>`;

    uniqueClasses.forEach(cls => {
        html += `<option value="${cls}">${cls}</option>`;
    });

    select.innerHTML = html;
}
renderClassFilter();


///////////////////////////////////
const filterClass = document.getElementById("filter-class");
const filterEmail = document.getElementById("filter-email");
const filterDate = document.getElementById("filter-date");

filterClass.addEventListener("change", applyFilter);
filterEmail.addEventListener("input", applyFilter);
filterDate.addEventListener("change", applyFilter);



function applyFilter() {
    const schedules = JSON.parse(localStorage.getItem("schedules")) || [];

    const selectedClass = document.getElementById("filter-class").value;
    const emailValue = document.getElementById("filter-email").value.toLowerCase();
    const dateValue = document.getElementById("filter-date").value;
    let filtered = schedules;
    
    if (selectedClass !== "Tất cả") {
        filtered = filtered.filter(item => item.class === selectedClass);
    }
     
    if (emailValue !== "") {
        filtered = filtered.filter(item =>
            item.email.toLowerCase().includes(emailValue)
        );
    }
    
    if (dateValue !== "") {
        filtered = filtered.filter(item => item.date === dateValue);
    }
    
    currentPage = 1;
    
    filteredData = filtered;
    renderUser(filteredData);
}

let deleteId = null;



// xóa 

// Mở popup và gán id cần xóa
function showDelete(id) {
    deleteId = id;
    document.getElementById("card-confirm").style.display = "block";
}

// Hàm hủy xóa 
function cancelDelete() {
    deleteId = null;
    document.getElementById("card-confirm").style.display = "none";
}

// Hàm xác nhận xóa 
function confirmDelete() {
    
    if (deleteId === null) return;

    let schedules = JSON.parse(localStorage.getItem("schedules")) || [];
    let classNames = JSON.parse(localStorage.getItem("classNames")) || [];

    // Lấy class của item bị xóa
    const deletedItem = schedules.find(item => item.id === deleteId);
    const deletedClass = deletedItem?.class;

    //xóa lịch tập 
    schedules = schedules.filter(item => item.id !== deleteId);

    const stillExists = schedules.some(item => item.class === deletedClass); // kiểm tra xem có còn ai trong class nếu không thfi xóa bỏ 
    if (!stillExists) {
        // Xóa class khỏi classNames
        classNames = classNames.filter(item => item.classArr !== deletedClass);
        localStorage.setItem("classNames", JSON.stringify(classNames));
    }


    localStorage.setItem("schedules", JSON.stringify(schedules));
    filteredData = schedules;

    deleteId = null;
    document.getElementById("card-confirm").style.display = "none";
    
    // render lại bảng + tổng + chart
    renderUser(JSON.parse(localStorage.getItem("schedules")) || []);
    renderTotal();
    updateTotalUI();
    renderChart();
}


// hiển thị theo lớp 
function renderClassOptions() {
    const classNames = JSON.parse(localStorage.getItem("classNames")) || [];
    const select = document.getElementById("class-name");

    const uniqueClasses = [...new Set(classNames.map(item => item.classArr))];

    let html = `<option value="" disabled selected>Chọn lớp học</option>`;

    uniqueClasses.forEach(cls => {
        html += `<option value="${cls}">${cls}</option>`;
    });

    select.innerHTML = html;
}
renderClassOptions();


// sửa lịch tập 
let editId = null;
function editSchedules(id) {
    const schedules = JSON.parse(localStorage.getItem("schedules")) || [];

    const schedule = schedules.find(item => item.id == id);

    if (!schedule) {
        return;
    }

    editId = id;

    // đổ dữ liệu lên form
    document.getElementById("class-name").value = schedule.class;
    document.getElementById("date").value = schedule.date;
    document.getElementById("time").value = schedule.time;

    // mở modal
    document.getElementById("modal").style.display = "block";
}
// thêm phần sửa vào mảng 
function addSchedule() {
    const className = document.getElementById("class-name").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    if (!className || !date || !time) {
        document.getElementById("error").style.display = "block";
        return;
    }
    // reset giờ hiện tại 
    const today = new Date();
    const selectedDate = new Date(date);

    // reset về 00:00:00 để so sánh đúng ngày
    today.setHours(0, 0, 0, 0);
    selectedDate.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        document.getElementById("error").innerText = "Không được chọn ngày trong quá khứ!";
        document.getElementById("error").style.display = "block";
        return;
    }

    let schedules = JSON.parse(localStorage.getItem("schedules")) || [];

    if (editId !== null) {

        schedules = schedules.map(item => {
            if (item.id === editId) {
                return {
                    ...item,
                    class: className,
                    date: date,
                    time: time
                };
            }
            return item;
        });

        editId = null;
    }

    localStorage.setItem("schedules", JSON.stringify(schedules));

    document.getElementById("modal").style.display = "none";

    renderUser(schedules);
    updateTotalUI();
    renderChart();
}

function cancel() {
    document.getElementById("modal").style.display = "none";

}

function cancelLogout(event) {
    event.preventDefault();
    document.getElementById("card-logout").style.display = "none";
}

function logout(event) {
    event.preventDefault();
    localStorage.removeItem("userLogin");
    localStorage.removeItem("adminLogin");
    window.location.href = "login.html";
}
function confirmLogout(event) {
    event.preventDefault();
    document.getElementById("card-logout").style.display = "block";
}