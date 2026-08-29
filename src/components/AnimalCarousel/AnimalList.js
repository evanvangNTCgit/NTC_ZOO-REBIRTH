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
import { zoo } from "../../exports/zooState.js";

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

export const AnimalListComponent = class extends HTMLElement {
    #zoo;

    constructor() {
        super();
        this.Render();
    }

    async Render() {
        try {
            this.#zoo = await zoo.getZoo();

            debugger;
            // Lets have this component be subscribed to the Zoo.
            this.#zoo.addObserver(this);

            const animalSection = document.createElement('section');
            animalSection.id = 'animalSection';
            const animalList = this.#zoo.animalsList;
            for (let i = 0; i < animalList.length; i++) {
                const animalCard = await makeAnAnimalCard(animalList[i]);
                animalSection.append(animalCard);
            }

            const styling = document.createElement('style');
            styling.textContent = `
            #animalSection {
  margin-top: 10px;
  background-color: rgba(254, 215, 102, 0.5);
  justify-items: center;
  text-align: center;
  display: grid;
  grid-template-columns: repeat(3, minmax(200px, 1fr));
}
            `;

            const shadowRoot = this.attachShadow({ mode: 'open' });
            shadowRoot.append(animalSection);
            shadowRoot.append(styling);
        }
        catch (err) {
            console.error('Failed to render Animal List Component: ', err);
        }
    }

    async update() {
        const shadowRoot = this.attachShadow({ mode: 'open' });
        while (shadowRoot.hasChildNodes) {
            shadowRoot.removeChild();
        }
        await this.Render();
    }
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

            const styling = document.createElement('style');
            styling.textContent = `
            .animalCard {
  display: block;
  background-color: #226ce0;
  padding: 5px;
  margin-bottom: 10px;
}

.animalCard > img {
  width: 100px;
  height: 100px;
}

.animalCard > p {
  color: white;
}
            `

            cardDiv.append(animalImage);
            cardDiv.append(idpara);
            cardDiv.append(namepara);
            cardDiv.append(speciespara);
            cardDiv.append(healthpara);
            cardDiv.append(openpara);
            cardDiv.append(styling);
            cardDiv.classList.add('animalCard'); // For proper styles.
            return cardDiv;
        } catch (err) {
            console.error(err);
        }
    } else {
        console.warn('Error tried to make an animal card of something not an animal: ', animal);
    }
}