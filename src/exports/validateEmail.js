/**
 * This function checks to see if an email is valid
 * @param {Email to be tested} email 
 * @returns boolean for if email is valid
 */
export function validateEmail(email) {
  // This is a pattern I check the email through to see if it is valid.
  const emailregEx = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  // Sprint B2 Lab 3: Zoo - Buffer Overflow and SQL
  // Part 2: Double checking length here:
  if (email.length > 254) {
    return false;
  }

  return emailregEx.test(email);
}