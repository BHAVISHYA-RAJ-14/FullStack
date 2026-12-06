const API_URL = "http://localhost:3006/users";

const form = document.getElementById("registerForm");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const feedback = document.getElementById("feedback");
const usersList = document.getElementById("usersList");

function showFeedback(message, type) {
  feedback.textContent = message;
  feedback.className = `feedback ${type}`;
}

async function loadUsers() {
  try {
    const response = await axios.get(API_URL);
    usersList.innerHTML = "";
    response.data.forEach((user) => {
      const li = document.createElement("li");
      li.textContent = `${user.name} (${user.email})`;
      usersList.appendChild(li);
    });
  } catch (error) {
    showFeedback("Unable to load users from port 3006.", "error");
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const email = emailInput.value.trim().toLowerCase();

  if (!name || !email) {
    showFeedback("Please provide both name and email.", "error");
    return;
  }

  try {
    // Step 1: Check if email already exists using GET /users?email=...
    const checkRes = await axios.get(API_URL, { params: { email } });

    if (checkRes.data.length > 0) {
      showFeedback("Email already registered.", "error");
      return;
    }

    // Step 2: Register new user via Axios POST
    await axios.post(API_URL, { name, email });
    showFeedback(`Successfully registered ${name}!`, "success");
    form.reset();
    loadUsers();
  } catch (error) {
    showFeedback("Registration request failed. Check JSON Server on port 3006.", "error");
  }
});

loadUsers();
