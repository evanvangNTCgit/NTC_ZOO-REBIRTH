/**
 * Displays the list of animals
 * 
 * Receives: Query result of zoo animals.
 * 
 * Sends: Props.animals
 * 
 * Template output
 * <Section id="animalSection">
 * <AnimalList/>
 * </Section>
 */

// https://www.youtube.com/watch?v=ggtL1rxpx8c&list=PLVvjrrRCBy2KKdOG3FxrXuhR8j2iUsuM7
export class AnimalCarousel extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });

        // Should be filled in with a query from my backend.
        this.animals = [];
    }

    set animals(value) {
        this._animals = value;
        this.render();
    }

    get animals(){
        return this._animals;
    }

    render() {
        this.shadowRoot.innerHTML = `
        <section>
        <h1>This is a test Component from Animal Carousel.</h1>
        </section>
        `
    }

    connectedCallback() {
        this.render();
    }
}