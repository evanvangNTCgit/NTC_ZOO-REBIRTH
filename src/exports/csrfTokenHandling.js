import { generateCSRFToken } from '../exports/generateCSRFToken.js';
import { setCooldown, checkCooldown } from '../exports/API_Cooldown.js';
import {
    services,
    userRoles,
    sessionStorageItems,
} from '../exports/servicesEnumerations.js';

document.addEventListener('DOMContentLoaded', () => {
    // If they dont have a token give them one.
    if (!sessionStorage.getItem(sessionStorageItems.clientAccessability)) {
        // Set a cooldown for when they can get their next token.
        setCooldown(services.authenticationToken);
        sessionStorage.setItem(services.authenticationToken, generateCSRFToken());

        // Now set up the token. They currently have guest accessability. 
        sessionStorage.setItem(
            sessionStorageItems.clientAccessability,
            userRoles.guest
        );
        document.getElementById('adminSection').classList.add('hidden');
    } else {
        console.log(`Client has a token! Their accessability is: ${sessionStorage.getItem(sessionStorageItems.clientAccessability)}`);
    }

    // Every 5 minutes check and see if client needs a new CSRF token.
    setInterval(() => {
        if (checkCooldown(services.authenticationToken)) {
            // Giving user a current authentication token.
            setCooldown(services.authenticationToken);
            sessionStorage.setItem(services.authenticationToken, generateCSRFToken());
            sessionStorage.setItem(
                sessionStorageItems.clientAccessability,
                userRoles.guest
            );

            console.log('Client received a new token');

            document.getElementById('adminSection').classList.add('hidden');
        } else {
            console.log('Client did not receive a new token');
            // do nothing. They already got a token.
        }
    }, 300000);
})