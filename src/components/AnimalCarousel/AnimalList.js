// import { AnimalCard } from "./AnimalCard.js";
// customElements.define("animal--card", AnimalCard);
/**
 * Displays the list of animal cards
 * 
 * Receives: Array of animals
 * 
 * Sends: Nothing
 * 
 * Template output
 * 
 * <section id="animalSection">
 * <animal-card></animal-card>
 * <animal-card></animal-card>
 * <animal-card></animal-card>
 * ...
 * </section>
 */

import { Animal } from "../../exports/animalClass.js";
import { getImagefromAPI } from "../../exports/API_Exports/getImageFromAPI.js";

/**
 * A component that displays the list of animals.
 * Requires the zoo to supply the animals to list.
 */
export const AnimalList = async (animalList) => {
    const animalSection = document.createElement('section');
    animalSection.id = 'animalSection';
    for (let i = 0; i < animalList.length; i++) {
        const animalCard = await makeAnAnimalCard(animalList[i]);
        animalSection.append(animalCard);
    }

    return animalSection;
}

/**
 * Function to make the animal card to go into the animal list.
 * @param {*} animal to make the card for.
 */
export const makeAnAnimalCard = async (animal) => {
    if (animal instanceof Animal) {
        try {
            const cardDiv = document.createElement('div');
            const animalImage = document.createElement('img');
            const [idpara, namepara, speciespara, healthpara, openpara] = [document.createElement('p'), document.createElement('p'), document.createElement('p'), document.createElement('p'), document.createElement('p')]

            // Image url to use for card.
            let imageUrl = "/documents/catPlaceholder.jpg";

            const data = await getImagefromAPI(animal.species);

            // If we got a photo from the API call set it now to the img URL.
            if (data?.photos?.[1]?.src?.tiny) {
                imageUrl = data.photos[1].src.tiny;
            }

            animalImage.src = imageUrl;
            animalImage.alt = animal.name;
            animalImage.onerror = "this.onerror=null; this.src='/documents/catPlaceholder.jpg';";

            idpara.textContent = `ID: ${animal.id}`;
            namepara.textContent = `Name: ${animal.name}`;
            speciespara.textContent = `Species: ${animal.species}`;
            healthpara.textContent = `Health Status: ${animal.getHealthStatus}`;
            openpara.textContent = `Open Status: ${animal.getOpenStatus}`;

            cardDiv.append(animalImage);
            cardDiv.append(idpara);
            cardDiv.append(namepara);
            cardDiv.append(speciespara);
            cardDiv.append(healthpara);
            cardDiv.append(openpara);
            cardDiv.classList.add('animalCard'); // For proper styles.

            return cardDiv;
        } catch (err) {
            console.error(err);
        }
    } else {
        console.warn('Error tried to make an animal card of something not an animal: ', animal);
    }
}