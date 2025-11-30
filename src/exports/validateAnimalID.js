// This is a function to validate the ID of user input.
export const validateID = function (input, animalList) {
  try {
    let validInput = true;

    input = Number(input)
    // Go through each animal and see if the ID is already taken.
    // If it is set the validInput to false, otherwise its not taken... return true.
    animalList.forEach((a) => {
      // We do == instead of === because it passes in a string. of "1".
      if (input == a.id) {
        validInput = false;
      }
    });

    return validInput;
  } catch (e) {
    return e;
  }
}