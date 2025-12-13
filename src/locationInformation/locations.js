/**
 * Part 3 Using geoLocation to get client location
 * Then they can compare their location to the zoos services.
 */

const clientLocationText = document.getElementById('clientLocationText');

/**
 * Show update the HTML to show the position of user so they can see how far they are from the services of the zoo. 
 * @param {Position of client} pos 
 */
const sucesssfullGeoLocation = function(pos) {
    try {
        clientLocationText.textContent = `Lat: ${pos.coords.latitude} Lon: ${pos.coords.longitude}`;
    } catch (e) {
        console.log(e.message);
    }
}

/**
 * Could not get client location okay let them know if could not get retrieved.
 */
const locationFailure = function() {
    try {
    console.log('Could not get Client Location.');
    clientLocationText.textContent = 'Failed to retrieve your location.';
    }
    catch(e) {
        console.log(e.message);
    }
}

/**
 * Checks if the users browser supports navigator.geoLocaiton
 * If it does attempt to get the location
 * otherwise let the client know their browser does not support geoLocation API.
 */
const getLocation = function() {
    try {
    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(sucesssfullGeoLocation, locationFailure);
    } else {
        clientLocationText.textContent = 'Your browser does not support geoLocation.';
    }
}
catch(e) {
    console.log(e.message);
}
}

document.addEventListener('DOMContentLoaded', () => {
    try {
    getLocation();
    }
    catch(e) {
        console.log(e.message);
    }
})