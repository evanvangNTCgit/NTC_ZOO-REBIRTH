import { getImagefromAPI } from "../../exports/API_Exports/getImageFromAPI.js";

/**
 * Displays the animals information with a nice image.
 * 
 * Receives: Animal
 * 
 * Sends: Nothing
 * 
 * Template output
 * <div class='animalCard' id='12_Foo'>
 * <img src=.../>
 * <p>ID: 12</p>
 * <p>Name: Foo</p>
 * <p>Species: Tiger</p>
 * <p>Health Status: Healthy</p>
 * <p>Open Status: Open</p>
 * </div>
 */
// https://www.youtube.com/watch?v=ggtL1rxpx8c&list=PLVvjrrRCBy2KKdOG3FxrXuhR8j2iUsuM7
export class AnimalCard extends HTMLElement {
    constructor() {
        super();
    }

    set AssignAnimal(value) {
        this.animalAssigned = value;
        this.render();
    }

    async render() {
        const animal = this.animalAssigned;

        let imageUrl = "/src/documents/catPlaceholder.jpg";

        try {
            const data = await getImagefromAPI(animal.species);

            if (data?.photos?.[1]?.src?.tiny) {
                imageUrl = data.photos[1].src.tiny;
            }
        } catch (error) {
            console.error("Failed to get animal image:", error);
        }

        this.innerHTML = `
            <div class="animalCard" id="${animal.id}_${animal.name}">
                <img 
                    src="${imageUrl}" 
                    alt="${animal.name}"
                    onerror="this.onerror=null; this.src='/src/documents/catPlaceholder.jpg';"
                />

                <p>ID: ${animal.id}</p>
                <p>Name: ${animal.name}</p>
                <p>Species: ${animal.species}</p>
                <p>Health Status: ${animal.getHealthStatus}</p>
                <p>Open Status: ${animal.getOpenStatus}</p>
            </div>
        `;
    }
}