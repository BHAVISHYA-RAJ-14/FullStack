// Q1 - Welcome Page Greeting using jQuery
$(document).ready(function () {
  const quotes = [
    "Small daily improvements lead to stunning results.",
    "Code is read much more often than it is written.",
    "Every bug fixed is a lesson permanently learned.",
    "Start where you are, use what you have, do what you can.",
    "Simplicity is the soul of efficiency.",
  ];
  let quoteIndex = 0;

  // Helper to compute greeting based on current hour of the day
  function getTimeGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning! Ready to build something great?";
    if (hour < 17) return "Good Afternoon! Keep your momentum going!";
    return "Good Evening! Great time to review and refine your work!";
  }

  // 1. On page load -> display personalized greeting based on time of day
  $("#greetingText").text(getTimeGreeting());

  // 2. Button "Change Greeting" -> cycles text through motivational quotes
  $("#changeGreetingBtn").on("click", function () {
    $("#greetingText").text(quotes[quoteIndex]);
    quoteIndex = (quoteIndex + 1) % quotes.length;
  });

  // Reset button restores the time-based greeting
  $("#resetGreetingBtn").on("click", function () {
    $("#greetingText").text(getTimeGreeting());
  });

  // 3. Toggle visibility of welcome message using another button
  $("#toggleMessageBtn").on("click", function () {
    $("#welcomeMessage").slideToggle(250);
  });

  // 4. Show an alert when the greeting heading is clicked
  $("#greetingText").on("click", function () {
    alert("Greeting Clicked: " + $(this).text());
  });

  // Bonus: clicking any preset item applies that quote directly
  $("#quotePresets li").on("click", function () {
    $("#greetingText").text($(this).data("quote"));
  });
});
