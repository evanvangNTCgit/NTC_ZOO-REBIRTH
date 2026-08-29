import { validateAnimalInput } from './animalInputValidation.js';
import * as zooCrud from './zooCrudFuncs.js';
import { CheckAndAskNotification } from '../exports/notificationcheck.js'
import { CheckAndRegisterServiceWorker } from '../exports/registerServiceWorker.js';
import { zoo } from '../exports/zooState.js';
import { postAnimalData } from '../exports/API_Exports/postAnimalData.js';

// Web Components
import { AnimalSectionUpdateService } from '../services/animalSectionUpdateService.js';

import { WeatherComponent } from '../components/Weather/WeatherComponent.js';
customElements.define('weather-component', WeatherComponent);
import { testComponentVang } from '../components/testComponents/vangComponent.js';
customElements.define('test-vang', testComponentVang);
import { AnimalListComponent } from '../components/AnimalCarousel/AnimalList.js';
customElements.define('animal-list', AnimalListComponent);
let TheZoo;

document.getElementById('addAnimalButton').addEventListener('click', () => {
  try {
    // Getting new animal data.
    let animalId = document.getElementById('idInput').value;
    let animalName = document.getElementById('nameInput').value;
    let animalSpecies = document.getElementById('speciesInput').value;
    let animalOpenStatus = document.getElementById('openStatusInput').checked;
    let animalHealthStatus = document.getElementById('healthStatusInput').value;

    // Now validation.
    let newAnimal = validateAnimalInput(
      animalId,
      animalName,
      animalSpecies,
      animalOpenStatus,
      animalHealthStatus,
      TheZoo
    );
    zooCrud.addAnimalToZoo(TheZoo, newAnimal);
    postAnimalData(TheZoo.animalsList);
  } catch (e) {
    console.log(`Error occured trying to add an animal ${e.message}`);
  }
});

document.addEventListener('DOMContentLoaded', async () => {
    TheZoo = await zoo.getZoo();

    CheckAndAskNotification();
    CheckAndRegisterServiceWorker();
});