// Q7 - Search Courses using jQuery .keyup() and .css()
$(document).ready(function () {
  // Store original plain text of each course title & description so highlights reset cleanly
  $(".course-card").each(function () {
    $(this).data("origTitle", $(this).find(".course-title").text());
    $(this).data("origDesc", $(this).find(".course-desc").text());
  });

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function filterCourses() {
    const query = $("#courseSearch").val().trim();
    const lowerQuery = query.toLowerCase();
    let visibleCount = 0;

    $(".course-card").each(function () {
      const $card = $(this);
      const origTitle = $card.data("origTitle");
      const origDesc = $card.data("origDesc");
      const combined = (origTitle + " " + origDesc).toLowerCase();

      // Restore plain text before checking match
      $card.find(".course-title").text(origTitle);
      $card.find(".course-desc").text(origDesc);

      if (lowerQuery === "" || combined.includes(lowerQuery)) {
        // 3. Show matching course
        $card.show();
        visibleCount++;

        // 2. Highlight matched text dynamically using .css()
        if (query !== "") {
          const regex = new RegExp(`(${escapeRegExp(query)})`, "gi");
          $card
            .find(".course-title")
            .html(origTitle.replace(regex, '<span class="matched-text">$1</span>'));
          $card
            .find(".course-desc")
            .html(origDesc.replace(regex, '<span class="matched-text">$1</span>'));

          $card.find(".matched-text").css({
            "background-color": "#fde047",
            color: "#1e293b",
            "font-weight": "700",
            padding: "0 2px",
            "border-radius": "3px",
          });
        }
      } else {
        // 3. Hide non-matching courses
        $card.hide();
      }
    });

    // 4. Update dynamic matched course count
    $("#matchCount").text(visibleCount);
  }

  // 1. Real-time search filtering on .keyup()
  $("#courseSearch").on("keyup", filterCourses);

  // 5. Clear search -> reset input and show all courses
  $("#clearSearchBtn").on("click", function () {
    $("#courseSearch").val("");
    filterCourses();
    $("#courseSearch").focus();
  });
});
