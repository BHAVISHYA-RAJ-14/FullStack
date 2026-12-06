// Q3 - Interactive FAQ using jQuery
$(document).ready(function () {
  // 1. Click on a question -> toggle its corresponding answer visibility
  $(".faq-question").on("click", function () {
    $(this).next(".faq-answer").slideToggle(200);
  });

  // 2. Hover on a question -> change question text color
  $(".faq-question").hover(
    function () {
      $(this).css("color", "#4f46e5");
    },
    function () {
      $(this).css("color", "#1e293b");
    }
  );

  // 3. Double-click any question -> collapse all answers
  $(".faq-question").on("dblclick", function () {
    $(".faq-answer").slideUp(200);
  });

  // 4. Focus on answer input -> highlight parent question background
  $(".feedback-input").on("focus", function () {
    $(this).closest(".faq-item").find(".faq-question").css("background-color", "#fef08a");
  });

  // 5. Blur from answer input -> reset parent question background color
  $(".feedback-input").on("blur", function () {
    $(this).closest(".faq-item").find(".faq-question").css("background-color", "#ffffff");
  });
});
