import { Animal } from '../animalClass.js'

/**
 * Gets animal data from the backend. ASYNCHRONOUS
 */
export const getAnimalData = async () => {
    try {
        const reponse = await fetch(`/animals`);

        if (reponse.ok) {
            console.log('Animal data retrieved!');
            let data = await reponse.json();

            try {
                // Ok so since JSON only stores public fields 
                // I need to recreate the list of animals so that private fields are still used.
                let listToReturn = [];

                data.forEach(animal => {
                    const element = new Animal(animal.id, animal.name, animal.species);

                    // Restore maintenance records
                    animal.maintenanceRecord.forEach(record => {
                        element.setmaintenanceRecord = record;
                    });

                    // Restore feeding schedule
                    element.setFeedingSchedule = animal.feedingSchedule;

                    // Restore coordinates
                    element.setLonCoords = animal.lonCoord;
                    element.setLatCoords = animal.latCoord;

                    // Restore open status (convert string → boolean)
                    element.setOpenStatus = animal.openStatus === "Open";

                    // Restore health status
                    element.setHealthstatus = animal.healthStatus;

                    listToReturn.push(element);
                });


                data = listToReturn;
            }
            catch (err) {
                // Okay could not set them up? Just keep going.
                console.error(err);
            }

            return data;
        }
    }
    catch (err) {
        console.log(`Failed to get animal data ${err}`);
    }
}