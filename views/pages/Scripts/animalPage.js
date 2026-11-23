import { AnimalSearchQueryComponent } from '../Components/AnimalSearchQueryComponent.js';

if (!customElements.get('animal-search')) {
  customElements.define('animal-search', AnimalSearchQueryComponent);
}