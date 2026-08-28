import { validateAnimalInput } from './animalInputValidation.js';
import * as zooCrud from './zooCrudFuncs.js';
import { CheckAndAskNotification } from '../exports/notificationcheck.js'
import { CheckAndRegisterServiceWorker } from '../exports/registerServiceWorker.js';
import { zoo } from '../exports/zooState.js';
import { postAnimalData } from '../exports/API_Exports/postAnimalData.js';

// Web Components
import { AnimalList } from '../components/AnimalCarousel/AnimalList.js';
import { AnimalSectionUpdateService } from '../services/animalSectionUpdateService.js';
import { WeatherComponent } from '../components/Weather/WeatherComponent.js';
import { testComponentVang } from '../components/testComponents/vangComponent.js';
customElements.define('test-vang', testComponentVang);

let TheZoo;
let zooSectionUpdate;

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
  try {
    TheZoo = await zoo.getZoo();

    zoo.getZoo().then((zoo) => {
      TheZoo = zoo;
    }).then(async () => {
      CheckAndAskNotification();
      CheckAndRegisterServiceWorker();
      const animalWrapper = document.getElementById('animalWrapper');
      const animalList = await AnimalList(TheZoo.animalsList);
      animalWrapper.append(animalList);

      zooSectionUpdate = new AnimalSectionUpdateService(TheZoo, animalWrapper);
    })
  } catch (e) {
    console.error(e.message);
  }

  const weatherWrapper = document.getElementById('weatherWrapper');
  const weatherComponent = await WeatherComponent();
  weatherWrapper.appendChild(weatherComponent)
});