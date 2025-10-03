self.addEventListener("install", (event) => {
  console.log("Service Worker installed");
});

self.addEventListener("activate", (event) => {
  console.log("Service Worker activated");
});

self.addEventListener("fetch", (event) => {
  console.log("Fetching:", event.request.url);
});

self.addEventListener("push", function (event) {
  console.log("Push event received:", event);

  let notificationData = {};

  // Check if there is a payload with the push event
  if (event.data) {
    notificationData = event.data.json(); // Assuming the payload is JSON formatted
    console.log("Notification Payload:", notificationData); // Log for debugging
  }

  // Set up default values if no payload
  const title = notificationData.title || "Default Title";
  const body = notificationData.body || "You have a new message!";

  // Display the notification
  event.waitUntil(
    self.registration.showNotification(title, {
      body: body,
    })
  );
});
