const API_URL = "http://localhost:3001/products";

$(document).ready(function () {
  function fetchProducts(query) {
    $("#loadingIndicator").removeClass("hidden");

    $.ajax({
      url: API_URL,
      method: "GET",
      data: query ? { q: query } : {},
      success: function (products) {
        renderResults(products);
      },
      error: function () {
        $("#resultsContainer").html(
          '<div class="empty-msg">Unable to reach JSON Server on port 3001.</div>'
        );
      },
      complete: function () {
        $("#loadingIndicator").addClass("hidden");
      },
    });
  }

  function renderResults(products) {
    const $container = $("#resultsContainer");
    $container.empty();

    if (!products || products.length === 0) {
      $container.html('<div class="empty-msg">No products found</div>');
      return;
    }

    products.forEach(function (product) {
      const $card = $('<article class="product-card"></article>');
      const $img = $("<img>").attr({ src: product.image, alt: product.name });
      const $title = $("<h2></h2>").text(product.name);
      const $price = $('<p class="product-price"></p>').text(`Rs. ${product.price}`);
      $card.append($img, $title, $price);
      $container.append($card);
    });
  }

  // Initial load + instant live search on keyup
  fetchProducts("");
  $("#searchInput").on("input", function () {
    fetchProducts($(this).val().trim());
  });
});
