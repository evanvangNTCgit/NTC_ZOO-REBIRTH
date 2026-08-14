import { Animal } from '../exports/animalClass.js';
import { validateID } from '../exports/validateAnimalID.js';
import { properString } from '../exports/properString.js';
import { stringSanitize } from '../exports/sanitize.js';

/**
 * Validates the input data for adding a new animal to the zoo.
 * @param {*} animalId int
 * @param {*} animalName string
 * @param {*} animalSpecies string
 * @param {*} animalOpenStatus boolean
 * @param {*} animalHealthStatus string
 * @param {*} Zoo object
 */
export const validateAnimalInput = (animalId, animalName, animalSpecies, animalOpenStatus, animalHealthStatus, Zoo) => {
    try {
        // Validating user inputted ID:
        if (
            !validateID(document.getElementById('idInput').value, Zoo.animalsList)
        ) {
            console.warn('User attempted to use an already occupied ID')
            return;
        }

        // Now sanitizing input.
        animalName = stringSanitize(animalName);
        animalSpecies = stringSanitize(animalSpecies);
        animalHealthStatus = stringSanitize(animalHealthStatus);

        // Now to proper case the strings.
        animalName = properString(animalName);
        animalSpecies = properString(animalSpecies);
        animalHealthStatus = properString(animalHealthStatus);

        let newAnimal = new Animal(animalId, animalName, animalSpecies);
        newAnimal.setHealthstatus = animalHealthStatus;

        return newAnimal;
    } catch {
        console.log(`Error occured trying to validate an animal input ${animalName}`)
    }
}

