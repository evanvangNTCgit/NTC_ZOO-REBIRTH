export const properString = function (input) {
  try {
    // Here I add a check for if the input is a string... If not stop this method. and log it to the console.
    let isItAString = typeof input;
    if (isItAString !== 'string') {
      //console.log('NOT A STRING HERE, view callstack.');
      // debugger; and if I wanted to really see the callstack put it in debugger here.
      //return;

      throw new Error(
        'A parameter that was not a string was passed into properString method.'
      );
    }

    // Get the first letter and the remaining part of the string.
    // Capitalise the first letter.
    // leave the rest.
    let firstLetter = input.substring(0, 1).toUpperCase();
    let finalString = input.substring(1, input.length).toLowerCase();

    return (firstLetter += finalString);
  } catch (e) {
    return e;
  }
}