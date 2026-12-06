// Q10 - Registration Form Validation using jQuery
$(document).ready(function () {
  // Existing registered emails used for uniqueness verification
  const registeredEmails = [
    "alice@example.com",
    "bob@example.com",
    "charlie@example.com",
    "priya@example.com",
    "rohan@example.com",
  ];

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Helper to mark a field invalid using .css() red border or clear error state
  function setFieldState($input, $errorEl, errorMessage) {
    if (errorMessage) {
      $input.css("border", "2px solid #dc2626");
      $errorEl.text(errorMessage);
      return false;
    }
    $input.css("border", "2px solid #16a34a");
    $errorEl.text("");
    return true;
  }

  function validateName() {
    const val = $("#fullName").val().trim();
    if (val === "") {
      return setFieldState($("#fullName"), $("#nameError"), "Name cannot be empty.");
    }
    return setFieldState($("#fullName"), $("#nameError"), "");
  }

  function validateEmail() {
    const val = $("#email").val().trim().toLowerCase();
    if (!emailRegex.test(val)) {
      return setFieldState($("#email"), $("#emailError"), "Please enter a valid email address.");
    }
    if (registeredEmails.includes(val)) {
      return setFieldState(
        $("#email"),
        $("#emailError"),
        "This email is already registered. Please use a unique email."
      );
    }
    return setFieldState($("#email"), $("#emailError"), "");
  }

  function validatePassword() {
    const val = $("#password").val();
    if (val.length < 8) {
      return setFieldState(
        $("#password"),
        $("#passwordError"),
        "Password must be at least 8 characters long."
      );
    }
    return setFieldState($("#password"), $("#passwordError"), "");
  }

  // Real-time field feedback while typing
  $("#fullName").on("input blur", validateName);
  $("#email").on("input blur", validateEmail);
  $("#password").on("input blur", validatePassword);

  // Submit handler
  $("#registrationForm").on("submit", function (event) {
    event.preventDefault();
    $("#formFeedback").removeClass("success").hide();

    const isNameOk = validateName();
    const isEmailOk = validateEmail();
    const isPasswordOk = validatePassword();

    if (isNameOk && isEmailOk && isPasswordOk) {
      const cleanEmail = $("#email").val().trim().toLowerCase();
      registeredEmails.push(cleanEmail);
      $("#registeredEmailList").append($("<li></li>").text(cleanEmail));

      $("#formFeedback")
        .addClass("success")
        .text(`Registration successful! Welcome, ${$("#fullName").val().trim()}.`)
        .fadeIn(200);

      $("#registrationForm")[0].reset();
      $("#fullName, #email, #password").css("border", "2px solid #cbd5e1");
    }
  });
});
