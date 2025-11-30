// This is a function that will makesure we do not put in a duplicate species.
export const validateSpecies = function (input, animalList) {
  try {
    let isItAString = typeof input;
    if (isItAString !== 'string') {
      throw new Error(
        'Parameter passed into validate species method was not a string.'
      );
    }

    let validInput = true;

    // Go through each animal and see if the species user put in already exists.
    // If it does NOT a valid input and in the end return if it passed this test.
    animalList.forEach((a) => {
      if (input.toLowerCase() === a.species.toLowerCase()) {
        validInput = false;
      }
    });
    return validInput;
  } catch (e) {
    return e;
  }
}