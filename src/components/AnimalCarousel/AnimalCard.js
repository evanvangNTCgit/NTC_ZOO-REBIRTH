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
        // let imageDisplay = await getImagefromAPI(this.animalAssigned.species);
        getImagefromAPI(this.animalAssigned.species).then((data) => {
            this.innerHTML = `
        <div class="animalCard" id="${this.animalAssigned.id}_${this.animalAssigned.name}">
        <img src="${data.photos[1].src.tiny}" onerror="this.onerror=null; this.src='/src/documents/catPlaceholder.jpg';"/>
        <p>ID: ${this.animalAssigned.id}</p>
        <p>Name: ${this.animalAssigned.name}</p>
        <p>Species: ${this.animalAssigned.species}</p>
        <p>Health Status: ${this.animalAssigned.getHealthStatus}</p>
        <p>Open Status: ${this.animalAssigned.getOpenStatus}</p>
        </div>
        `;
        })
    }
}