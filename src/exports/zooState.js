// zooState.js
import { Animal } from '../exports/animalClass.js';

export const zoo = {
    animalsList: [],
    openStatus: true,
    visitorCount: 0,

    addAnimal(animal) {
        if (!animal?.name || !animal?.species) throw new Error('Invalid animal data');
        this.animalsList.push(animal);
    },

    toggleZooStatus() {
        this.openStatus = !this.openStatus;
    },

    getOpenStatus() {
        return this.openStatus;
    },

    getGuestCount() {
        return this.visitorCount;
    },

    admitVisitor() {
        this.visitorCount += 1;
        fetch('/admitVisitor', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ zooOperation: 'admitted a new visitor' }),
        });
    },

    getAnimalHealthStatusCurrently() {
        return this.animalsList
            .map(
                (a) =>
                    `Health Status for ${a.name} the ${a.species}: ${a.getHealthStatus}|| `
            )
            .join('');
    },
};