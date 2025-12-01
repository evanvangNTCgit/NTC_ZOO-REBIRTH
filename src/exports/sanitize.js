/**
 * Checks every character in the string to see if any 
 * SQL injection or XSS characters/phrases are used.
 * @param {String to sanitize} string 
 * @returns The sanitized string
 */
export const stringSanitize = function (string) {
  try {
    // Check if a string is passed in...
    let isItAString = typeof string;
    if (isItAString !== 'string') {
      // Okay its not throw an error.
      throw new Error(
        'Parameter passed into sanitize method was not a string.'
      );
    }

    let sqlKeyWords = ['1=1', '1 = 1', 'SELECT', 'FROM', 'WHERE'];
    sqlKeyWords.forEach((i) => {
      if (string.includes(i)) {
        string = string.replace(i, 'BLANK');
        console.log('SUSPICIOUS ACTIVITY USER TRIED TO ACCESS SQL DATABASE', i);
      }
    });

    // Here are the special characters of such we want to change.
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#x27;',
      '/': '&#x2F;',
    };

    // If a string contains any of them replace it with what we put in the map.
    // If it sees a < and > replace them with &lt, & gt.
    const reg = /[&<>"'/]/gi;
    return string.replace(reg, (match) => map[match]);
  } catch (e) {
    return e;
  }
}