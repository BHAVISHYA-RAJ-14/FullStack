// Q9 - Multi-jQuery Widgets using jQuery.noConflict(true)
// jq1 = jQuery 1.12.4 | jq2 = jQuery 3.7.1

// Display live versions to prove both jQuery instances coexist safely
jq2(document).ready(function () {
  jq2("#versionStatus").text(
    `Loaded jq1: v${jq1.fn.jquery} | Loaded jq2: v${jq2.fn.jquery}`
  );
});

// === Version 1 (jq1): Carousel slider rotation & active widget highlighting ===
jq1(function ($) {
  const $slides = $(".slide");
  let slideIdx = 0;

  function showSlide(index) {
    $slides.removeClass("active").hide();
    $slides.eq(index).addClass("active").fadeIn(250);
  }

  $("#nextSlideBtn").on("click", function () {
    slideIdx = (slideIdx + 1) % $slides.length;
    showSlide(slideIdx);
  });

  $("#prevSlideBtn").on("click", function () {
    slideIdx = (slideIdx - 1 + $slides.length) % $slides.length;
    showSlide(slideIdx);
  });

  // Auto-rotate carousel every 4 seconds using jQuery v1
  setInterval(function () {
    slideIdx = (slideIdx + 1) % $slides.length;
    showSlide(slideIdx);
  }, 4000);

  // Highlight active widget when clicked using jQuery v1
  $(".widget-card").on("click", function () {
    $(".widget-card").removeClass("active-widget");
    $(this).addClass("active-widget");
  });
});

// === Version 2 (jq2): Modal popups & hover tooltips ===
jq2(function ($) {
  // Modal open/close handlers managed by jQuery v2
  $("#openModalBtn").on("click", function () {
    $("#notificationModal").css("display", "flex").hide().fadeIn(200);
  });

  $("#closeModalBtn").on("click", function () {
    $("#notificationModal").fadeOut(200);
  });

  // Attach hover tooltips to widgets using jQuery v2
  const $tooltip = $("#customTooltip");

  $(".widget-card")
    .on("mouseenter", function (event) {
      const tipText = $(this).data("tooltip");
      $tooltip.text(tipText).show();
      $tooltip.css({
        top: event.clientY + 14 + "px",
        left: event.clientX + 14 + "px",
      });
    })
    .on("mousemove", function (event) {
      $tooltip.css({
        top: event.clientY + 14 + "px",
        left: event.clientX + 14 + "px",
      });
    })
    .on("mouseleave", function () {
      $tooltip.hide();
    });
});
