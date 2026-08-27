import { Animal } from '../exports/animalClass.js';
import { getImagefromAPI } from '../exports/API_Exports/getImageFromAPI.js';
import { validateAnimalInput } from './animalInputValidation.js';
import * as zooCrud from './zooCrudFuncs.js';
import { CheckAndAskNotification } from '../exports/notificationcheck.js'
import { CheckAndRegisterServiceWorker } from '../exports/registerServiceWorker.js';
import { CheckCooldownAndShowLatestWeather } from '../exports/API_Exports/OpenWeatherAPI.js';
import { zoo } from '../exports/zooState.js';
import { getAnimalData } from '../exports/API_Exports/getAnimalData.js';
import { postAnimalData } from '../exports/API_Exports/postAnimalData.js';
import { vangText } from '../components/testComponents/vangComponent.js';

// Web Components
import { AnimalCard } from '../components/AnimalCarousel/AnimalCard.js';
customElements.define("animal-card", AnimalCard);
import { WeatherComponent } from '../components/Weather/WeatherComponent.js';
customElements.define("weather-component", WeatherComponent);
import { AnimalList } from '../components/AnimalCarousel/AnimalList.js';
customElements.define("animal-list", AnimalList);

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
      zoo
    );
    zooCrud.addAnimalToZoo(zoo, newAnimal);
    postAnimalData(zoo.animalsList);
  } catch (e) {
    console.log(`Error occured trying to add an animal ${e.message}`);
  }
});

document.addEventListener('DOMContentLoaded', async () => {
  try {
    CheckAndAskNotification();
    CheckAndRegisterServiceWorker();
    // CheckCooldownAndShowLatestWeather();

    const animalList = document.createElement('animal-list');
    zoo.addObserver(animalList);

    const animalWrapper = document.getElementById('animalWrapper');
    animalWrapper.append(animalList);

    // const vangTextBox = vangText("Test");
    // animalWrapper.append(vangTextBox);

    const animalFetch = await getAnimalData();
    // If the fetch returns an array and the array is a list of animals...
    zoo.setAnimals(animalFetch);

    // populateAnimalSection();
  } catch (e) {
    console.error(e.message);
  }
});