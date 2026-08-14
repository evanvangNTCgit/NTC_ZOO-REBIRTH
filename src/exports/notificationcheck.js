const askForNotification = () => {
    try {
        Notification.requestPermission((status) => {
            console.log('Notification permission status:', status);
        });
    } catch (e) {
        console.log('Error happened requesting for notification Permission', e);
    }
};

export const CheckAndAskNotification = async () => {
    // Check for notification support.
    if ('Notification' in window) {
        askForNotification();
    } else {
        console.warn('Notifications are not supported by this browser.');
    }
}