let staffList = JSON.parse(localStorage.getItem("staffList")) || [];

let inputName = document.getElementById("inputName");
let inputDob = document.getElementById("inputDob");
let inputEmail = document.getElementById("inputEmail");
let inputAddress = document.getElementById("inputAddress");
let editId = document.getElementById("editId");
let tableBody = document.getElementById("tableBody");

function saveData() {
    localStorage.setItem("staffList", JSON.stringify(staffList));
};

function validate(name, dob, email) {
    if (name === "") return "Tên không được để trống";
    if (dob === "") return "Ngày sinh không được để trống";
    if (email === "") return "Email không được để trống";
    if (!email.includes("@") || !email.includes(".")) {
        return "Email không hợp lệ";
    }
    for (let i = 0; i < staffList.length; i++) {
        if (staffList[i].email === email && staffList[i].id != editId.value) {
        return "Email đã tồn tại";
        }
    }
    return null;
};

function addOrEditStaff() {
    let name = inputName.value.trim();
    let dob = inputDob.value;
    let email = inputEmail.value.trim();
    let address = inputAddress.value.trim();

    let error = validate(name, dob, email);
    if (error) {
        alert(error);
        return;
    }
 
    if (editId.value) {
        for (let i = 0; i < staffList.length; i++) {
            if (staffList[i].id == editId.value) {
                staffList[i].name = name;
                staffList[i].dob = dob;
                staffList[i].email = email;
                staffList[i].address = address;
            }
        }
        alert("Cập nhật thành công!");
    } else {
        let newStaff = {
            id: staffList.length !== 0 ? staffList[staffList.length - 1].id + 1 : 1,
            name: name,
            dob: dob,
            email: email,
            address: address
        };
        staffList.push(newStaff);
        alert("Thêm thành công!");
    }
    saveData();
    resetForm();
    render();
};

function deleteStaff(id) {
    if (!confirm("Bạn có chắc muốn xóa không?")) return;
    for (let i = 0; i < staffList.length; i++) {
        if (staffList[i].id === id) {
            staffList.splice(i, 1);
            break;
        }
    }
    alert("Xóa thành công!");
    saveData();
    render();
};

function editStaff(id) {
    for (let i = 0; i < staffList.length; i++) {
        if (staffList[i].id === id) {
            inputName.value = staffList[i].name;
            inputDob.value = staffList[i].dob;
            inputEmail.value = staffList[i].email;
            inputAddress.value = staffList[i].address;
            editId.value = id;
            document.getElementById("formTitle").innerText = "Cập nhật nhân viên";
            document.getElementById("btnSubmit").innerText = "Lưu thay đổi";
        }
    }
};

function resetForm() {
    inputName.value = "";
    inputDob.value = "";
    inputEmail.value = "";
    inputAddress.value = "";
    editId.value = "";
    document.getElementById("formTitle").innerText = "Thêm nhân viên mới";
    document.getElementById("btnSubmit").innerText = "Thêm nhân viên";
};

function formatDate(date) {
    let d = new Date(date);
    let day = String(d.getDate()).padStart(2, "0");
    let month = String(d.getMonth() + 1).padStart(2, "0");
    let year = d.getFullYear();
    return `${day}/${month}/${year}`;
};

function render() {
    tableBody.innerHTML = "";
    if (staffList.length === 0) {
        tableBody.innerHTML = `
        <tr>
            <td colspan="6" style="text-align:center">
            Chưa có nhân viên nào
            </td>
        </tr>
        `;
        return;
    }
    for (let i = 0; i < staffList.length; i++) {
        tableBody.innerHTML += `
        <tr>
            <td>${i + 1}</td>
            <td>${staffList[i].name}</td>
            <td>${formatDate(staffList[i].dob)}</td>
            <td>${staffList[i].email}</td>
            <td>${staffList[i].address}</td>
            <td>
            <div class="td-actions">
                <button class="btn btn-sm btn-edit" onclick="editStaff(${staffList[i].id})">✏ Sửa</button>
                <button class="btn btn-sm btn-delete" onclick="deleteStaff(${staffList[i].id})">✕ Xóa</button>
            </div>
            </td>
        </tr>`;
    }
};

render();