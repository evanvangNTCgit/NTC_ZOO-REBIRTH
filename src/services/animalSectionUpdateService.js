import { zoo } from "../exports/zooState.js";
import { AnimalList } from "../components/AnimalCarousel/AnimalList.js";

/**
 * Updates an animal section
 * @param {*} zooToWatch The zoo to subscribe to.
 * @param {*} sectionToUpdate The section to update with when zoo gets an added animal.
 */
export const AnimalSectionUpdateService = class {
    #section; // Section for this class to update when zoo notifies its observers.

    constructor(zooToWatch, sectionToUpdate) {
        if (!(zooToWatch instanceof zoo)) {
            console.error('Failure to watch a zoo. item passed in not a zoo', zooToWatch);
            return;
        };

        if (!(sectionToUpdate instanceof Element)) {
            console.error('No proper HTML Element (preferably section) provided to give an update to.');
            return;
        }
        this.#section = sectionToUpdate;

        zooToWatch.addObserver(this);
    };

    async update(animalList) {

        debugger;

        // Grab all of the cards.
        const animalCardsToRemove = document.querySelectorAll('.animalCard')
        animalCardsToRemove.forEach((card) => {
            // Grab the parent node and remove it...
            if(card.parentNode){
                card.parentNode.removeChild(card);
            }
        });
        // Clear out the section.
        // while(this.#section.firstChild){
        //     this.#section.remove(this.#section.firstChild);
        // }

        // Now add on the updated animal list.
        const animalListToAdd = await AnimalList(animalList);
        this.#section.appendChild(animalListToAdd);
    }
}