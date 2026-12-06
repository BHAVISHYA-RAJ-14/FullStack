const API_URL = "http://localhost:3005/timetable";
const daySelect = document.getElementById("daySelect");
const container = document.getElementById("timetableContainer");

async function loadTimetable(day) {
  container.innerHTML = '<div class="empty-msg">Loading schedule...</div>';

  try {
    const response = await fetch(`${API_URL}?day=${encodeURIComponent(day)}`);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const classes = await response.json();

    if (!classes || classes.length === 0) {
      container.innerHTML = '<div class="empty-msg">No classes today.</div>';
      return;
    }

    container.innerHTML = "";
    classes.forEach((item) => {
      const card = document.createElement("article");
      card.className = "class-card";

      const title = document.createElement("h2");
      title.textContent = item.subject;

      const meta = document.createElement("p");
      meta.className = "class-meta";
      meta.textContent = `Faculty: ${item.faculty} | Time: ${item.time}`;

      card.append(title, meta);
      container.appendChild(card);
    });
  } catch (error) {
    container.innerHTML =
      '<div class="empty-msg">Unable to fetch timetable. Ensure JSON Server is running on port 3005.</div>';
  }
}

daySelect.addEventListener("change", (event) => {
  loadTimetable(event.target.value);
});

loadTimetable(daySelect.value);
