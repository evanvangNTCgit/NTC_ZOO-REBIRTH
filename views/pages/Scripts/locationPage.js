import { UserLocationComponent } from '../Components/UserLocationComponent.js';

if (!customElements.get('user-location')) {
  customElements.define('user-location', UserLocationComponent);
}