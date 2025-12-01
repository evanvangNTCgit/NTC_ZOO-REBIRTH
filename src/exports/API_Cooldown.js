/**
 * This is a function that pushes the service that we wish
 * to put a cool down on into session storage
 * we set it by capturing the current time
 * @param {The service we wish to put a cool down.} service
 */
export const setCooldown = (service) => {
  try {
    sessionStorage.setItem(`${String(service)} API cd`, Date.now());
  } catch (e) {
    return e;
  }
};

/**
 * Grabs the service current cooldown on session storage
 * And checks to see if it has been 10 minutes.
 * @param {Service to check cooldown on} service 
 * @returns boolean of if it has been 10 minutes since last service call.
 */
export const checkCooldown = (service) => {
  try {
    const cooldown = sessionStorage.getItem(`${String(service)} API cd`);
    const currentDate = Date.now();

    // 10 minutes in milliseconds
    if((cooldown + 600000) < currentDate){
        return true;
    } else {
        return false;
    }
  } catch (e) {
    return e;
  }
};
