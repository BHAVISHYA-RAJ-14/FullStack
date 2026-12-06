const API_URL = "http://localhost:3002/employees";
const tableBody = document.getElementById("employeeTableBody");
const errorBanner = document.getElementById("errorBanner");

function showError(msg) {
  errorBanner.textContent = msg;
  errorBanner.classList.remove("hidden");
}

function clearError() {
  errorBanner.classList.add("hidden");
  errorBanner.textContent = "";
}

function loadEmployees() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", API_URL, true);

  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status < 300) {
      const employees = JSON.parse(xhr.responseText);
      renderEmployees(employees);
    } else {
      showError("Failed to fetch employees from JSON Server.");
    }
  };

  xhr.onerror = function () {
    showError("Network error: Make sure JSON Server is running on port 3002.");
  };

  xhr.send();
}

function renderEmployees(employees) {
  tableBody.innerHTML = "";
  employees.forEach((emp) => {
    const row = document.createElement("tr");
    row.dataset.id = emp.id;

    row.innerHTML = `
      <td>${emp.id}</td>
      <td>${emp.name}</td>
      <td><span class="status-badge ${emp.status}">${emp.status}</span></td>
      <td><button class="toggle-btn" type="button">Toggle Status</button></td>
    `;

    const badge = row.querySelector(".status-badge");
    const button = row.querySelector(".toggle-btn");

    button.addEventListener("click", () => toggleEmployeeStatus(emp, badge, button));
    tableBody.appendChild(row);
  });
}

function updateBadgeUI(badge, status) {
  badge.textContent = status;
  badge.className = `status-badge ${status}`;
}

function toggleEmployeeStatus(emp, badge, button) {
  clearError();
  const previousStatus = emp.status;
  const nextStatus = previousStatus === "active" ? "inactive" : "active";

  // Immediately update UI (optimistic update)
  emp.status = nextStatus;
  updateBadgeUI(badge, nextStatus);
  button.disabled = true;

  const xhr = new XMLHttpRequest();
  xhr.open("PATCH", `${API_URL}/${emp.id}`, true);
  xhr.setRequestHeader("Content-Type", "application/json");

  xhr.onload = function () {
    button.disabled = false;
    if (xhr.status < 200 || xhr.status >= 300) {
      // Revert UI on server error
      emp.status = previousStatus;
      updateBadgeUI(badge, previousStatus);
      showError(`Failed to update ${emp.name} (HTTP ${xhr.status}). Reverted status.`);
    }
  };

  xhr.onerror = function () {
    button.disabled = false;
    // Revert UI on network failure
    emp.status = previousStatus;
    updateBadgeUI(badge, previousStatus);
    showError(`Network failure while updating ${emp.name}. Reverted to "${previousStatus}".`);
  };

  xhr.send(JSON.stringify({ status: nextStatus }));
}

loadEmployees();
