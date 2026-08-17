import { Animal } from '../exports/animalClass.js';
import { getImagefromAPI } from '../exports/API_Exports/getImageFromAPI.js';
import { validateID } from '../exports/validateAnimalID.js';
import { properString } from '../exports/properString.js';
import { stringSanitize } from '../exports/sanitize.js';
import { generateCSRFToken } from '../exports/generateCSRFToken.js';
import { setCooldown, checkCooldown } from '../exports/API_Cooldown.js';
import { notify } from './notify.js';
import {
    services,
    userRoles,
    sessionStorageItems,
} from '../exports/servicesEnumerations.js';
import { validateAnimalInput } from './animalInputValidation.js';

/**
 * Adds an animal to the zoo's animal list.
 * @param {*} zoo to add the animal to.
 * @param {*} animal being added to the zoos list.
 */
export const addAnimalToZoo = async (zoo, animal) => {
    try {
        zoo.addAnimal(animal);

        console.log(`Successfully added an animal ${animal.name}`)
    } catch (e) {
        console.error(`Failed to add animal ${e}`)
    }
}

export const updateAnAnimalInTheZoo = async (animal) => {
    try {
        fetch('/animalHealthStatusUpdate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                zooOperation: `animal health status was changed for ID: ${animal.id} ${animal.name} From ${animal.getHealthStatus} to ${newHealthStatus}`,
            }),
        });

        animal.setHealthstatus = newHealthStatus;
        const options = {
            icon: 'icon-192x192.png',
            data: {
                timestamp: Date.now(),
            },
        };
        notify(`Successfully Changed Health Status for ${animal.name}`, options);
    }
    catch (e) {

    }
}