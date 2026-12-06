// Q4 - Special Offer Banner using jQuery
$(document).ready(function () {
  // 1. Hide button on each specific banner hides that banner
  $(".hide-single-btn").on("click", function () {
    $(this).closest(".offer-banner").hide();
  });

  // Top "Hide Selected Banner" hides the first visible banner
  $("#hideBtn").on("click", function () {
    $(".offer-banner:visible").first().hide();
  });

  // 2. "Show All Banners" displays all hidden banners
  $("#showBtn").on("click", function () {
    $(".offer-banner").show();
  });

  // 3. Slide Up / Slide Down buttons toggle banner panels smoothly
  $("#slideUpBtn").on("click", function () {
    $(".offer-banner").slideUp(350);
  });

  $("#slideDownBtn").on("click", function () {
    $(".offer-banner").slideDown(350);
  });

  // 4. Fade Out / Fade In buttons gradually hide/show banners
  $("#fadeOutBtn").on("click", function () {
    $(".offer-banner").fadeOut(500);
  });

  $("#fadeInBtn").on("click", function () {
    $(".offer-banner").fadeIn(500);
  });

  // 5. Automatically rotate through spotlight banners every 5 seconds using fadeOut() / fadeIn()
  const $slides = $(".spotlight-slide");
  let currentIndex = 0;

  // Show the initial banner immediately
  $slides.eq(currentIndex).fadeIn(400);

  setInterval(function () {
    $slides.eq(currentIndex).fadeOut(400, function () {
      currentIndex = (currentIndex + 1) % $slides.length;
      $slides.eq(currentIndex).fadeIn(400);
    });
  }, 5000);
});
