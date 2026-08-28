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
import { WeatherComponent } from '../components/Weather/WeatherComponent.js';
import { AnimalList } from '../components/AnimalCarousel/AnimalList.js';
customElements.define("weather-component", WeatherComponent);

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
    const animalFetch = await getAnimalData();
    // If the fetch returns an array and the array is a list of animals...
    zoo.setAnimals(animalFetch);

    const animalWrapper = document.getElementById('animalWrapper');
    const animalList = await AnimalList(zoo.animalsList);
    animalWrapper.append(animalList);
  } catch (e) {
    console.error(e.message);
  }
});