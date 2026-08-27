export const zoo = {
    animalsList: [],
    openStatus: true,
    visitorCount: 0,
    observers: [],

    /**
     * Adds an observer to the zoo.
     * MAKE SURE TO PROVIDE AN UPDATE METHOD.
     * @param {*} observer to add to zoo.
     */
    addObserver(observer) {
        this.observers.push(observer);
    },

    /**
     * Removes specified observer from zoo.
     * @param {*} observer to remove from zoo.
     */
    removeObserver(observer) {
        // this.observers.forEach((ob) => {
        //     if (ob === observer)
        //         this.observers.pop(ob);
        // })

        const index = this.observers.indexOf(observer);
        if (index !== -1) {
            this.observers.splice(index, 1);
        }
    },

    /**
     * Notifys all observers of the change
     * Provides the array of animals in the zoo.
     */
    notifyObservers() {
        this.observers.forEach((ob) => {
            try {
                ob.update(this.animalsList);
            } catch (err) {
                console.log('Error trying to update an observer: ', err);
            }
        })
    },

    addAnimal(animal) {
        if (!animal?.name || !animal?.species) throw new Error('Invalid animal data');
        this.animalsList.push(animal);
        this.notifyObservers();
    },

    setAnimals(animals){
        this.animalsList = animals;
        this.notifyObservers();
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