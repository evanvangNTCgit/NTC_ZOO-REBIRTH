/**
 * This function checks to see if a phone number is valid.
 * @param {Phone number to be tested} phoneNum 
 * @returns boolean for if phone number is valid
 */
export function validatePhoneNumber(phoneNum) {
  // Regular expression used to make sure user put in a valid phone number.
  /* 
    A Regular Expression is a sequence of characters that forms a search pattern.
    RegExp are be used for:

    Text searching
    Text replacing
    Text validation
  */

  // Sprint B2 Lab 3: Zoo - Buffer Overflow and SQL
  // Part 2: Double checking length here:
  if (phoneNum.length > 15) {
    return false;
  }
  const phoneRegex = /^(\+\d{1,2}\s?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/gm;

  return phoneRegex.test(phoneNum);
}