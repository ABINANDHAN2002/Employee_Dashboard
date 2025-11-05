let employees = JSON.parse(localStorage.getItem("employees")) || [];
let editIndex = null;
const form = document.getElementById("empForm");
const modal = document.getElementById("empModal");
const addBtn = document.getElementById("addEmpBtn");
const closeBtn = document.querySelector(".closeBtn");
const cancelBtn = document.getElementById("cancelBtn");
const empContainer = document.getElementById("employeeContainer");
const searchInput = document.getElementById("search");
const exportBtn = document.getElementById("exportExcel");
const totalCount = document.getElementById("totalCount");
const itCount = document.getElementById("itCount");
const adminCount = document.getElementById("adminCount");
const financeCount = document.getElementById("financeCount");
const hrCount = document.getElementById("hrCount");

addBtn.onclick = () => {
  modal.style.display = "flex";
  document.getElementById("modalTitle").textContent = "Add Employee";
  form.reset();
  editIndex = null;
};

closeBtn.onclick = () => closeModal();
cancelBtn.onclick = () => closeModal();
window.onclick = (e) => {
  if (e.target === modal) closeModal();
};

function closeModal() {
  modal.style.display = "none";
  form.reset();
  editIndex = null;
}


form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const dept = document.getElementById("dept").value;
  const desig = document.getElementById("desig").value.trim();
  const joinDate = document.getElementById("joinDate").value;

  if (!name || !phone || !dept) {
    alert("Please fill all required fields!");
    return;
  }

  const exist = employees.find((emp, i) => emp.phone === phone && i !== editIndex);
  if (exist) {
    alert("Employee already exists!");
    return;
  }

  const empData = { name, email, phone, dept, desig, joinDate };

  if (editIndex === null) {
    employees.push(empData);
  } else {
    employees[editIndex] = empData;
  }

  saveAndRender();
  closeModal();
});


function saveAndRender() {
  localStorage.setItem("employees", JSON.stringify(employees));
  renderEmployees();
}

function renderEmployees(list = employees) {
  empContainer.innerHTML = "";

  if (list.length === 0) {
    empContainer.innerHTML = "<p style='text-align:center;color:#666;'>No employees found</p>";
    updateCounts();
    return;
  }

  list.forEach((emp, i) => {
    const card = document.createElement("div");
    card.className = "emp-card";
    card.innerHTML = `
      <h3>${emp.name}</h3>
      <p><strong>Email:</strong> ${emp.email || "-"}</p>
      <p><strong>Phone:</strong> ${emp.phone}</p>
      <p><strong>Department:</strong> ${emp.dept}</p>
      <p><strong>Designation:</strong> ${emp.desig || "-"}</p>
      <p><strong>Joining:</strong> ${emp.joinDate || "-"}</p>
      <div class="btn-group">
        <button class="btn-small btn-edit-small">Edit</button>
        <button class="btn-small btn-delete-small">Delete</button>
      </div>
    `;

 
    card.querySelector(".btn-edit-small").onclick = () => editEmp(i);
   
    card.querySelector(".btn-delete-small").onclick = () => deleteEmp(i);

    empContainer.appendChild(card);
  });

  updateCounts();
}
function updateCounts() {
  totalCount.textContent = employees.length;
  itCount.textContent = employees.filter(e => e.dept === "IT").length;
  adminCount.textContent = employees.filter(e => e.dept === "Admin").length;
  financeCount.textContent = employees.filter(e => e.dept === "Finance").length;
  hrCount.textContent = employees.filter(e => e.dept === "HR").length;
}
function editEmp(index) {
  const emp = employees[index];
  document.getElementById("name").value = emp.name;
  document.getElementById("email").value = emp.email;
  document.getElementById("phone").value = emp.phone;
  document.getElementById("dept").value = emp.dept;
  document.getElementById("desig").value = emp.desig;
  document.getElementById("joinDate").value = emp.joinDate;

  editIndex = index;
  document.getElementById("modalTitle").textContent = "Edit Employee";
  modal.style.display = "flex";
}

function deleteEmp(index) {
  if (!confirm("Are you sure you want to delete this employee?")) return;
  employees.splice(index, 1);
  saveAndRender();
}

searchInput.addEventListener("input", (e) => {
  const text = e.target.value.toLowerCase();
  const filtered = employees.filter(emp =>
    emp.name.toLowerCase().includes(text) || emp.dept.toLowerCase().includes(text)
  );
  renderEmployees(filtered);
});


exportBtn.onclick = () => {
  if (employees.length === 0) {
    alert("No data to export!");
    return;
  }

  const headers = ["Name", "Email", "Phone", "Department", "Designation", "JoiningDate"];
  const csvRows = [headers.join(",")];

  employees.forEach(e => {
    const row = [e.name, e.email, e.phone, e.dept, e.desig || "", e.joinDate || ""];
    csvRows.push(row.map(v => `"${(v || "").replace(/"/g, '""')}"`).join(","));
  });

  const csvContent = "data:text/csv;charset=utf-8," + csvRows.join("\n");
  const link = document.createElement("a");
  link.href = encodeURI(csvContent);
  link.download = "employees.csv";
  link.click();
};


renderEmployees();
