import { Animal } from "./animalClass.js";
import { getAnimalData } from "./API_Exports/getAnimalData.js";

export const zoo = class {

    static #instance;

    constructor(zooAnimals) {
        // If zoo instance already made...
        if (zoo.#instance) {
            return this.#instance;
        }

        // If it is an array of animals...
        if (Array.isArray(zooAnimals)) {
            for (const animal of zooAnimals) {
                if (!(animal instanceof Animal)) {
                    console.error('Tried to make a zoo without an array of animals:')
                    console.table(zooAnimals);
                    return;
                }
            }
        }

        this.animalsList = zooAnimals;
        zoo.#instance = this;
    }

    animalsList = [];
    openStatus = true;
    visitorCount = 0;
    #observers = [];

    static async getZoo() {
        if (zoo.#instance) {
            return zoo.#instance;
        } else {
            const animalFetch = await getAnimalData();
            this.#instance = new zoo(animalFetch);
            return this.#instance;
        }
    }

    /**
     * Adds an observer to the zoo.
     * MAKE SURE TO PROVIDE AN UPDATE METHOD.
     * @param {*} observer to add to zoo.
     */
    addObserver(observer) {
        this.#observers.push(observer);
    };

    /**
     * Removes specified observer from zoo.
     * @param {*} observer to remove from zoo.
     */
    removeObserver(observer) {
        const index = this.#observers.indexOf(observer);
        if (index !== -1) {
            this.#observers.splice(index, 1);
        }
    };

    /**
     * Notifys all observers of the change
     * Provides the array of animals in the zoo.
     */
    notifyObservers() {
        this.#observers.forEach((ob) => {
            try {
                ob.update(this.animalsList);
            } catch (err) {
                console.log('Error trying to update an observer: ', err);
            }
        })
    };

    addAnimal(animal) {
        if (!animal?.name || !animal?.species) throw new Error('Invalid animal data');
        this.animalsList.push(animal);
        this.notifyObservers();
    };

    setAnimals(animals) {
        this.animalsList = animals;
        this.notifyObservers();
    };

    toggleZooStatus() {
        this.openStatus = !this.openStatus;
    };

    getOpenStatus() {
        return this.openStatus;
    };

    getGuestCount() {
        return this.visitorCount;
    };

    admitVisitor() {
        this.visitorCount += 1;
        fetch('/admitVisitor', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ zooOperation: 'admitted a new visitor' }),
        });
    };

    getAnimalHealthStatusCurrently() {
        return this.animalsList
            .map(
                (a) =>
                    `Health Status for ${a.name} the ${a.species}: ${a.getHealthStatus}|| `
            )
            .join('');
    };
};