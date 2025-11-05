let employees = JSON.parse(localStorage.getItem("employees")) || [];
let editIndex = -1;


const empForm = document.getElementById("empForm");
const empContainer = document.getElementById("employeeContainer");
const totalCount = document.getElementById("totalCount");
const itCount = document.getElementById("itCount");
const adminCount = document.getElementById("adminCount");
const financeCount = document.getElementById("financeCount");
const hrCount = document.getElementById("hrCount");
const modal = document.getElementById("empModal");
const closeBtn = document.querySelector(".closeBtn");
const addEmpBtn = document.getElementById("addEmpBtn");
const searchInput = document.getElementById("search");
const exportBtn = document.getElementById("exportExcel");
const cancelBtn = document.getElementById("cancelBtn");


addEmpBtn.addEventListener("click", () => {
  modal.style.display = "flex";
  empForm.reset();
  editIndex = -1;
  document.getElementById("modalTitle").textContent = "Add Employee";
});


closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
  empForm.reset();
  editIndex = -1;
});
cancelBtn.addEventListener("click", () => {
  modal.style.display = "none";
  empForm.reset();
  editIndex = -1;
});


window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
    empForm.reset();
    editIndex = -1;
  }
});


empForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const dept = document.getElementById("dept").value;
  const desig = document.getElementById("desig").value.trim();
  const joinDate = document.getElementById("joinDate").value;

  if (!name || !phone || !dept) {
    alert("Please fill required fields!");
    return;
  }

 
  const duplicate = employees.find((emp, i) => emp.phone === phone && i !== editIndex);
  if (duplicate) {
    alert("Employee already exists !");
    return;
  }

  const empData = { name, email, phone, dept, desig, joinDate };

  if (editIndex === -1) {

    employees.push(empData);
  } else {
   
    employees[editIndex] = empData;
  }

  localStorage.setItem("employees", JSON.stringify(employees));
  renderEmployees();
  modal.style.display = "none";
  empForm.reset();
  editIndex = -1;
});


function renderEmployees(filtered = employees) {
  empContainer.innerHTML = "";

  const list = Array.isArray(filtered) ? filtered : employees;

  if (list.length === 0) {
    empContainer.innerHTML = "<p style='text-align:center;color:#65748b;'>No employees found</p>";
  }

  list.forEach((emp, index) => {
    const card = document.createElement("div");
    card.classList.add("emp-card");

    
    card.innerHTML = `
      <h3>${emp.name}</h3>
      <p><strong>Email:</strong> ${emp.email || "-"}</p>
      <p><strong>Phone:</strong> ${emp.phone}</p>
      <p><strong>Department:</strong> ${emp.dept}</p>
      <p><strong>Designation:</strong> ${emp.desig || "-"}</p>
      <p><strong>Joining:</strong> ${emp.joinDate || "-"}</p>
      <div class="btn-group">
        <button class="btn-small btn-edit-small" data-index="${index}">Edit</button>
        <button class="btn-small btn-delete-small" data-index="${index}">Delete</button>
      </div>
    `;

    
    const editBtn = card.querySelector(".btn-edit-small");
    const delBtn = card.querySelector(".btn-delete-small");

    editBtn.addEventListener("click", () => editEmp(index));
    delBtn.addEventListener("click", () => deleteEmp(index));

    empContainer.appendChild(card);
  });

  updateCounts();
}


function updateCounts() {
  totalCount.textContent = employees.length;
  itCount.textContent = employees.filter((e) => e.dept === "IT").length;
  adminCount.textContent = employees.filter((e) => e.dept === "Admin").length;
  financeCount.textContent = employees.filter((e) => e.dept === "Finance").length;
  hrCount.textContent = employees.filter((e) => e.dept === "HR").length;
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
  if (confirm("Are you sure to delete this employee?")) {
    employees.splice(index, 1);
    localStorage.setItem("employees", JSON.stringify(employees));
    renderEmployees();
  }
}


searchInput.addEventListener("input", (e) => {
  const val = (e.target.value || "").toLowerCase();
  const filtered = employees.filter(
    (emp) =>
      (emp.name || "").toLowerCase().includes(val) ||
      (emp.dept || "").toLowerCase().includes(val)
  );
  renderEmployees(filtered);
});


exportBtn.addEventListener("click", () => {
  if (employees.length === 0) {
    alert("No employee data to export!");
    return;
  }
  const headers = ["Name", "Email", "Phone", "Department", "Designation", "JoiningDate"];
  const rows = employees.map((e) => [e.name, e.email, e.phone, e.dept, e.desig || "", e.joinDate || ""]);

  let csv = "data:text/csv;charset=utf-8," + headers.join(",") + "\n";
  rows.forEach((r) => {
    csv += r.map((c) => {
      
      if (c === undefined || c === null) return "";
      const s = String(c).replace(/"/g, '""');
      
      return s.includes(",") ? `"${s}"` : s;
    }).join(",") + "\n";
  });

  const link = document.createElement("a");
  link.setAttribute("href", encodeURI(csv));
  link.setAttribute("download", "employees.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});


renderEmployees();
