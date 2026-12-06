const API_URL = "http://localhost:3003/tasks";

$(document).ready(function () {
  function getQueryParams(filterValue) {
    if (filterValue === "low") return { priority: "Low" };
    if (filterValue === "medium") return { priority: "Medium" };
    if (filterValue === "high") return { priority: "High" };
    if (filterValue === "completed") return { completed: true };
    return {};
  }

  function loadTasks(filterValue) {
    $.ajax({
      url: API_URL,
      method: "GET",
      data: getQueryParams(filterValue),
      success: function (tasks) {
        renderTasks(tasks);
      },
      error: function () {
        $("#taskList").html(
          '<li class="task-item">Error loading tasks from JSON Server on port 3003.</li>'
        );
      },
    });
  }

  function renderTasks(tasks) {
    const $list = $("#taskList");
    $list.empty();

    if (!tasks || tasks.length === 0) {
      $list.html('<li class="task-item">No matching tasks found.</li>');
      return;
    }

    tasks.forEach(function (task) {
      const $li = $('<li class="task-item"></li>');
      const $left = $('<div class="task-left"></div>');

      const $checkbox = $('<input type="checkbox" />').prop("checked", task.completed);
      const $title = $('<span class="task-title"></span>')
        .text(task.title)
        .toggleClass("done", task.completed);

      $checkbox.on("change", function () {
        const nextCompleted = $(this).is(":checked");
        $.ajax({
          url: `${API_URL}/${task.id}`,
          method: "PATCH",
          contentType: "application/json",
          data: JSON.stringify({ completed: nextCompleted }),
          success: function () {
            loadTasks($("#filterSelect").val());
          },
          error: function () {
            alert("Failed to update task status.");
            $checkbox.prop("checked", !nextCompleted);
          },
        });
      });

      const $badge = $("<span></span>")
        .addClass(`priority-badge priority-${task.priority}`)
        .text(task.priority);

      $left.append($checkbox, $title);
      $li.append($left, $badge);
      $list.append($li);
    });
  }

  $("#filterSelect").on("change", function () {
    loadTasks($(this).val());
  });

  loadTasks("all");
});
