export const testComponentVang = class extends HTMLElement {
    constructor() {
        super();

        const pElem = document.createElement('p');
        pElem.textContent = 'Test Vang';

        /**
         * The ShadowRoot interface of the Shadow DOM API is the root node of a DOM subtree that is rendered separately from a document's main DOM tree.
         * https://stackoverflow.com/questions/34119639/what-is-shadow-root
         */
        const shadowRoot = this.attachShadow({ mode: 'open' });
        shadowRoot.appendChild(pElem);
    }
}