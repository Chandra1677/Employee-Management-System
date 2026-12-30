
let employees = JSON.parse(localStorage.getItem("employees")) || [];
let nextId = Number(localStorage.getItem("nextId")) || 1;

const employeeForm = document.getElementById("employeeForm");
const employeeTable = document.getElementById("employeeTable");
const searchInput = document.getElementById("search");

function saveEmployees() {
    localStorage.setItem("employees", JSON.stringify(employees));
    localStorage.setItem("nextId", nextId);
}

function displayEmployees(employeeList = employees) {
    employeeTable.innerHTML = "";

    employeeList.forEach(employee => {
        const row = document.createElement("tr");

        const values = [
            employee.id,
            employee.name,
            employee.email,
            employee.department,
            employee.salary
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.onclick = () => editEmployee(employee.id);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = () => deleteEmployee(employee.id);

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        employeeTable.appendChild(row);
    });
}

employeeForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const employeeId = document.getElementById("employeeId").value;

    const employee = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        department: document.getElementById("department").value,
        salary: Number(document.getElementById("salary").value)
    };

    if (employeeId) {
        const index = employees.findIndex(emp => emp.id === Number(employeeId));

        if (index !== -1) {
            employees[index] = {
                id: Number(employeeId),
                ...employee
            };
        }
    } else {
        employee.id = nextId++;
        employees.push(employee);
    }

    saveEmployees();
    displayEmployees();
    employeeForm.reset();

    document.getElementById("employeeId").value = "";
    document.getElementById("submitBtn").textContent = "Add Employee";
});

function editEmployee(id) {
    const employee = employees.find(emp => emp.id === id);

    if (!employee) return;

    document.getElementById("employeeId").value = employee.id;
    document.getElementById("name").value = employee.name;
    document.getElementById("email").value = employee.email;
    document.getElementById("department").value = employee.department;
    document.getElementById("salary").value = employee.salary;

    document.getElementById("submitBtn").textContent = "Update Employee";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function deleteEmployee(id) {
    if (confirm("Are you sure you want to delete this employee?")) {
        employees = employees.filter(emp => emp.id !== id);

        saveEmployees();
        displayEmployees();
    }
}

searchInput.addEventListener("input", function() {
    const searchText = this.value.toLowerCase();

    const filteredEmployees = employees.filter(employee =>
        employee.name.toLowerCase().includes(searchText) ||
        employee.email.toLowerCase().includes(searchText) ||
        employee.department.toLowerCase().includes(searchText)
    );

    displayEmployees(filteredEmployees);
});

displayEmployees();
