const csrfToken = "CSRF-Token";

document.addEventListener("DOMContentLoaded", () => {
  // If user has no CSRF Token...
  if (!sessionStorage.getItem(csrfToken)) {
    giveUserNewCSRFToken();
  }

  // Every 5 minutes check if client needs a new CSRF Token
  setInterval(
    () => {
      if (checkCooldown(csrfToken)) {
        giveUserNewCSRFToken();
      }
      console.table(sessionStorage);
    },
    5 * 60 * 1000,
  );

  console.table(sessionStorage);
});

/**
 * Function to give user a new CSRF Token.
 * Also sets their cooldown.
 */
const giveUserNewCSRFToken = () => {
  // Set up a token and set a cooldown.
  sessionStorage.setItem(csrfToken, generateCSRFToken());

  setCooldown(csrfToken);
};

/**
 * Gernates a CSRF token.
 * @returns A generated CSRF Token for the client.
 */
const generateCSRFToken = function () {
  try {
    // Create an array to hold 32 random bytes
    // 1 byte = 8 bits
    // 8 times 32 = 256 bits
    const array = new Uint8Array(32);
    // Fill the array with cryptographically secure random values
    window.crypto.getRandomValues(array);
    // Convert the array to a hexadecimal string

    let tokenValue = Array.from(array, (b) =>
      b.toString(16).padStart(2, "0"),
    ).join("");
    return tokenValue;
  } catch (e) {
    console.log(
      `An error happened trying to generate a CSRF token method likely may not be supported in browser ${e.message}`,
    );
  }
};

/**
 * Grabs the service current cooldown on session storage
 * And checks to see if it has been 10 minutes.
 * @param {Service to check cooldown on} service
 * @returns boolean of if it has been 10 minutes since last service call.
 */
const checkCooldown = (service) => {
  try {
    const cooldown = sessionStorage.getItem(`${String(service)} cd`);
    const currentDate = Date.now();

    // 10 minutes in milliseconds
    if (cooldown + 600000 < currentDate) {
      return true;
    } else {
      return false;
    }
  } catch (e) {
    return e;
  }
};

/**
 * This is a function that pushes the service that we wish
 * to put a cool down on into session storage
 * we set it by capturing the current time
 * @param {service} service we wish to put a cool down.
 */
const setCooldown = (service) => {
  try {
    sessionStorage.setItem(`${String(service)} cd`, Date.now());
  } catch (e) {
    return e;
  }
};
