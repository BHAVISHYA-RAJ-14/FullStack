// Q2 - Product Highlight using jQuery
$(document).ready(function () {
  // 4. Apply distinct styling to discounted products using attribute selector [data-discount]
  $(".product-card[data-discount]").css({
    "border-left": "6px solid #16a34a",
    "background-color": "#f0fdf4",
  });

  // 1 & 5. Click on a product -> highlight background and check stock data attribute
  $(".product-card").on("click", function () {
    const $card = $(this);
    const productName = $card.find("h2").text();
    const stock = Number($card.data("stock"));

    // Toggle highlight class on clicked product
    $card.toggleClass("highlighted");

    // Reset inline background if highlighted so CSS highlight color takes effect clearly
    if ($card.hasClass("highlighted")) {
      $card.css("background-color", "#fef9c3");
    } else if ($card.is("[data-discount]")) {
      $card.css("background-color", "#f0fdf4");
    } else {
      $card.css("background-color", "#ffffff");
    }

    // 5. Show an alert if the product is out of stock (using data-stock attribute)
    if (stock === 0) {
      alert(`Notice: "${productName}" is currently out of stock!`);
    }
  });

  // 2. Hover over a product -> smoothly reveal additional product details
  $(".product-card").hover(
    function () {
      $(this).find(".extra-details").stop(true, true).slideDown(180);
    },
    function () {
      $(this).find(".extra-details").stop(true, true).slideUp(180);
    }
  );

  // 3. Clicking the Favorite icon -> toggles "selected" class without triggering card click
  $(".fav-btn").on("click", function (event) {
    event.stopPropagation();
    $(this).toggleClass("selected");
  });
});
