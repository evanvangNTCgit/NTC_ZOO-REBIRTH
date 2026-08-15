// Service Worker Registration
const registerServiceWorker = async () => {
    try {
        // Check if service workers are supported
        if ('serviceWorker' in navigator) {
            const registration = await navigator.serviceWorker.register('/sw.js');
            console.log('Service Worker registered:', registration);
        } else {
            console.log('Service Workers are not supported in this browser.');
        }
    } catch (error) {
        console.error('Service Worker registration failed:', error);
    }
};

/**
 * Checks to see if browser supports service worker and registers one.
 */
export const CheckAndRegisterServiceWorker = async () => {
    try {
    if ('serviceWorker' in navigator) {
        registerServiceWorker();
    }
}
catch (e) {
    console.error(`Error occured registering service worker ${e}`)
}
}