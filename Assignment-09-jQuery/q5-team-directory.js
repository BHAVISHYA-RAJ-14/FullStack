// Q5 - Team Members Directory using jQuery DOM traversal
$(document).ready(function () {
  // 1. Click a manager -> highlight all direct reports
  $(".manager-card").on("click", function () {
    const managerId = $(this).data("manager-id");
    $(".employee-item").removeClass("highlight-report");
    $(`.employee-item[data-manager='${managerId}']`).addClass("highlight-report");
  });

  // 2. Hover on an employee name -> show contact info using .next()
  $(".emp-name").hover(
    function () {
      $(this).next(".contact-info").stop(true, true).fadeIn(150);
    },
    function () {
      $(this).next(".contact-info").stop(true, true).fadeOut(150);
    }
  );

  // 3. Click on a department title -> change background of all members in that department using .children()
  $(".department-title").on("click", function () {
    const $deptBox = $(this).closest(".department-box");
    // Traverse via .children() down to .team-body -> .employee-list -> .employee-item
    $deptBox
      .children(".team-body")
      .children(".employee-list")
      .children(".employee-item")
      .css("background-color", "#e0f2fe");
  });

  // 4. Select a random employee -> highlight sibling employees using .siblings()
  $("#randomSiblingBtn").on("click", function () {
    const $allEmployees = $(".employee-item");
    $allEmployees.removeClass("highlight-sibling selected-random");

    const randomIdx = Math.floor(Math.random() * $allEmployees.length);
    const $chosen = $allEmployees.eq(randomIdx);
    $chosen.addClass("selected-random");
    $chosen.siblings(".employee-item").addClass("highlight-sibling");
  });

  // 5. Collapse/expand team using .parent() and .find()
  $(".collapse-team-btn").on("click", function () {
    $(this).parent().parent().find(".employee-list").slideToggle(250);
  });

  // Reset all visual highlights
  $("#resetDirectoryBtn").on("click", function () {
    $(".employee-item")
      .removeClass("highlight-report highlight-sibling selected-random")
      .css("background-color", "");
  });
});
