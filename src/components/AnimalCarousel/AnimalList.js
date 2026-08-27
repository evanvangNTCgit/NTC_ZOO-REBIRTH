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

/**
 * A component that displays the list of animals.
 * Requires the zoo to supply the animals to list.
 */
export class AnimalList extends HTMLElement {
    constructor() {
        super();
    }

    async update(zooAnimals) {
        const animalSection = document.createElement('section');
        animalSection.id = "animalSection";
        for (const animal of zooAnimals) {
            const AnimalCard = document.createElement('animal-card');
            AnimalCard.AssignAnimal = animal;
            animalSection.append(AnimalCard);
        }

        this.innerHTML = "";
        this.append(animalSection);
    }

    async render() {
        this.innerHTML = `
        <section id="animalSection">
        </section>
        `
    }
}