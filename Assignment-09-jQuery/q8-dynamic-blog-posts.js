// Q8 - Dynamic Blog Posts using jQuery DOM manipulation
$(document).ready(function () {
  function createPostElement(title, body, isFeatured = false) {
    const $article = $('<article class="blog-post"></article>');
    if (isFeatured) {
      $article.addClass("featured");
    }
    const $h2 = $("<h2></h2>").text(title);
    const $p = $("<p></p>").text(body);
    $article.append($h2, $p);
    return $article;
  }

  // 1. "Add New Post" -> append a new post at the end of the list
  $("#addPostBtn").on("click", function () {
    const title = $("#postTitleInput").val().trim() || "New Engineering Update";
    const body =
      $("#postBodyInput").val().trim() ||
      "Dynamically appended blog post added from the admin dashboard.";
    $("#blogList").append(createPostElement(title, body));
    $("#postTitleInput, #postBodyInput").val("");
  });

  // 2. "Prepend Featured Post" -> insert a featured post at the top of the list
  $("#prependFeaturedBtn").on("click", function () {
    const title = $("#postTitleInput").val().trim() || "Featured: Full-Stack Architecture Guide";
    const body =
      $("#postBodyInput").val().trim() ||
      "Pinned at the top of the feed using jQuery .prepend().";
    $("#blogList").prepend(createPostElement(title, body, true));
    $("#postTitleInput, #postBodyInput").val("");
  });

  // 3. "Remove Last Post" -> delete the last blog post element
  $("#removeLastBtn").on("click", function () {
    const $posts = $("#blogList .blog-post");
    if ($posts.length === 0) {
      alert("No posts remaining to remove.");
      return;
    }
    $posts.last().remove();
  });

  // 4. Add tags to posts using .before() and .after() for placement
  $("#addTagBtn").on("click", function () {
    const tagText = $("#tagInput").val().trim() || "#WebDev";
    $(".blog-post").each(function () {
      const $heading = $(this).find("h2");
      const $paragraph = $(this).find("p");
      // Place a category badge before the heading and a tag pill after the summary
      $heading.before('<span class="tag-badge">Tagged</span>');
      $paragraph.after($('<span class="tag-badge"></span>').text(tagText));
    });
  });

  // 5. Highlight posts containing a specific keyword dynamically
  $("#highlightKeywordBtn").on("click", function () {
    const keyword = $("#keywordInput").val().trim().toLowerCase();
    $(".blog-post").css("background-color", "");

    if (!keyword) return;

    $(".blog-post").each(function () {
      const postText = $(this).text().toLowerCase();
      if (postText.includes(keyword)) {
        $(this).css("background-color", "#fef08a");
      }
    });
  });
});
