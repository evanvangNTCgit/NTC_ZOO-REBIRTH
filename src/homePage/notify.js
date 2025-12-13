/**
 * Sends a notification to user
 * Only runs when permission is granted.
 * @param {*} title title of notification
 * @param {*} options further options of the notification. REQUIRED.
 */
export function notify(title, options) {
  // Make sure service worker ready for notification
  navigator.serviceWorker.ready
    // Now we can get the registration and show the title(parameter)
    .then((reg) => {
      reg.showNotification(title, options);
    });
}
