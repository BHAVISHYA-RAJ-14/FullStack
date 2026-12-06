// Q6 - Event Subscription Panel using .on() and .off()
$(document).ready(function () {
  // 5. Dynamically insert a success message into the DOM on each action
  function showSuccessMessage(message) {
    $("#statusContainer").empty();
    const $banner = $('<div class="success-banner"></div>').text(message);
    $("#statusContainer").append($banner);
  }

  // Attach click events to a topic element using .on()
  function bindTopicEvents($item) {
    const topicTitle = $item.find(".topic-name").text();

    // 1. Subscribe -> enable notifications
    $item.find(".sub-btn").on("click.subscription", function () {
      $item
        .find(".notif-badge")
        .removeClass("off")
        .addClass("on")
        .text("Notifications: Enabled");
      showSuccessMessage(`Subscribed! Notifications enabled for "${topicTitle}".`);
    });

    // 2. Unsubscribe -> disable notifications
    $item.find(".unsub-btn").on("click.subscription", function () {
      $item
        .find(".notif-badge")
        .removeClass("on")
        .addClass("off")
        .text("Notifications: Disabled");
      showSuccessMessage(`Unsubscribed! Notifications disabled for "${topicTitle}".`);
    });

    // 4. Remove specific subscription -> detach .off() event and remove topic
    $item.find(".detach-btn").on("click.subscription", function () {
      $item.find("button").off(".subscription");
      $item.slideUp(220, function () {
        $(this).remove();
      });
      showSuccessMessage(`Detached event listeners (.off) and removed "${topicTitle}".`);
    });
  }

  // Bind events to the initial 5 subscription topics
  $(".topic-item").each(function () {
    bindTopicEvents($(this));
  });

  // 3. Dynamically add new subscription topic and attach .on() click events
  $("#addTopicBtn").on("click", function () {
    const rawValue = $("#newTopicInput").val().trim();
    if (!rawValue) {
      alert("Please enter a topic name first.");
      return;
    }

    const $newItem = $(`
      <li class="topic-item">
        <div class="topic-info">
          <span class="topic-name"></span>
          <span class="notif-badge off">Notifications: Disabled</span>
        </div>
        <div class="topic-actions">
          <button class="sub-btn" type="button">Subscribe</button>
          <button class="unsub-btn" type="button">Unsubscribe</button>
          <button class="detach-btn" type="button">Remove &amp; Detach (.off)</button>
        </div>
      </li>
    `);

    $newItem.find(".topic-name").text(rawValue);
    $("#topicsList").append($newItem);

    // Attach .on() events to the newly created DOM element
    bindTopicEvents($newItem);

    $("#newTopicInput").val("");
    showSuccessMessage(`Added new subscription topic "${rawValue}" with active .on() listeners.`);
  });
});
