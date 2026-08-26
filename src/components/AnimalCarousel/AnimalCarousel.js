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
    }

    connectedCallback(){
        this.shadowRoot.innerHTML = `
        <section>
        <h1>This is a test Component from Animal Carousel.</h1>
        </section>
        `
    }
}