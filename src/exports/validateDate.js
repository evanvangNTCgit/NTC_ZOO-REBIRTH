/** 
 * @param {This should be the date in milliseconds from January 1, 1970 or Date.Now()} date 
 * @returns boolean on if the date has been passed the current date.
 * 
 * For example if it is Dec 1st, but the input is at the millisecond of November 1st it will return false
 */
export const validateDate = function (date) {
  try {
    let passed = false;

    // The current time of the user.
    const currentDate = new Date().getTime();

    passed = date > currentDate;

    // Now return if it passed.
    return passed;
  } catch {
    return false; 
  }
}