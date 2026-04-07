
const classNames = JSON.parse(localStorage.getItem("classNames")) || [];
const userLogin = JSON.parse(localStorage.getItem("userLogin"));

if (!userLogin) {
    window.location.href = "login.html";
}
const service = JSON.parse(localStorage.getItem("service")) || [];
///////////////////////////////////
function render() {
    let service = JSON.parse(localStorage.getItem("service")) || [];
    let str = "";
    for (let i = 0; i < service.length; i++) {
        str += `<tr>
            <td>${service[i].class}</td>
            <td>${service[i].describe}</td>
            <td><img src="${service[i].img}" width="80"></td>
            <td style="display: flex;">
                <button style="color: blue;" onclick="updateService(${service[i].id})">Sửa</button>
                <button style="color: red; margin-left: 10px;" onclick="displayDelete(${service[i].id})">Xóa</button>
            </td>
        </tr>`;
    }

    document.getElementById("tbody-text").innerHTML = str;
}

render();

///////////////////////////////////
function cancel() {
    document.getElementById("card").style.display = "none";
    document.getElementById("class-name").value = "";
    document.getElementById("describe").value = "";
    document.getElementById("img").value = "";
    editId = null;
    document.getElementById("btn2").innerHTML = "Thêm";
}

function displayService() {
    document.getElementById("card").style.display = "block";
    document.getElementById("class-name").value = "";
    document.getElementById("describe").value = "";
    document.getElementById("img").value = "";
    editId = null;

    document.getElementById("btn2").innerHTML = "Thêm";
}
///////////////////////////////////
function addService() {
    
    let service = JSON.parse(localStorage.getItem("service")) || [];
    let classNames = JSON.parse(localStorage.getItem("classNames")) || [];

    const className = document.getElementById("class-name").value.trim();
    const describe = document.getElementById("describe").value.trim();
    const img = document.getElementById("img").value.trim();


    if (!className || !describe || !img) {
        document.getElementById("error").innerText = "Vui lòng nhập đầy đủ thông tin!";
        document.getElementById("error").style.display = "block";
        return;
    }
    document.getElementById("error").style.display = "none";

    if (editId) {
        const oldClass = service.find(item => item.id == editId)?.class;
        service = service.map(item => {
            if (item.id == editId) {
                return { ...item, class: className, describe, img };
            }
            return item;
        });
        if (oldClass !== className) {
            const index = classNames.findIndex(item => item.classArr === oldClass);
            if (index !== -1) {
                classNames[index].classArr = className;
            }
        }

        editId = null;

    } else {
        const isDuplicate = service.some(item => item.class === className);
        if (isDuplicate) {
            document.getElementById("error").innerText = "Dịch vụ đã tồn tại!";
            document.getElementById("error").style.display = "block";
            return;
        }
        service.push({
            id: Date.now() + Math.random(),
            class: className,
            describe,
            img,
        });
        if (!classNames.some(item => item.classArr === className)) {
            classNames.push({ classArr: className });
        }
    }
    localStorage.setItem("service", JSON.stringify(service));
    localStorage.setItem("classNames", JSON.stringify(classNames));

    render();
    document.getElementById("card").style.display = "none";
    document.getElementById("class-name").value = "";
    document.getElementById("describe").value = "";
    document.getElementById("img").value = "";
    document.getElementById("btn2").innerHTML = "Thêm";
}

let editId = null;

function updateService(id) {
    document.getElementById("card").style.display = "block";

    let service = JSON.parse(localStorage.getItem("service")) || [];
    let serviceId = service.find(item => item.id == id);

    document.getElementById("class-name").value = serviceId.class;
    document.getElementById("describe").value = serviceId.describe;
    document.getElementById("img").value = serviceId.img;

    document.getElementById("btn2").innerHTML = "Lưu";
    editId = id;
}
let deleteId = null;

function displayDelete(id) {
    document.getElementById("card-confirm").style.display = "block";
    deleteId = id;
}

function cancelDelete() {
    document.getElementById("card-confirm").style.display = "none";
}

function deleteService() {
    let service = JSON.parse(localStorage.getItem("service")) || [];
    let classNames = JSON.parse(localStorage.getItem("classNames")) || [];

   
    const deletedItem = service.find(item => item.id === deleteId);
    const deletedClass = deletedItem?.class;

   
    let newService = service.filter(item => item.id !== deleteId);

    
    const stillExists = newService.some(item => item.class === deletedClass);

    if (!stillExists) {
        
        classNames = classNames.filter(item => item.classArr !== deletedClass);
        localStorage.setItem("classNames", JSON.stringify(classNames));
    }

    localStorage.setItem("service", JSON.stringify(newService));

    render();

    document.getElementById("card-confirm").style.display = "none";
}

function confirmLogout(event) {
    event.preventDefault();
    document.getElementById("card-logout").style.display = "block";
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