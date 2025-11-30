// A function that runs the name input into a regular expression.
export const validateName = function (input) {
  try {
    let isItAString = typeof input;
    if (isItAString !== 'string') {
      throw new Error(
        'Parameter passed into validate name method was not a string.'
      );
    }

    let nameRegEx = /^[a-zA-Z ]+$/;

    // If it passes return true. if not return false.
    if (nameRegEx.test(input)) {
      return true;
    } else {
      return false;
    }
  } catch (e) {
    return e;
  }
}