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

// Web Components
import { AnimalCarousel } from '../components/AnimalCarousel/AnimalCarousel.js';
customElements.define("animal-carousel", AnimalCarousel);
import { AnimalCard } from '../components/AnimalCarousel/AnimalCard.js';
customElements.define("animal-card", AnimalCard);
import { WeatherComponent } from '../components/Weather/WeatherComponent.js';
customElements.define("weather-component", WeatherComponent);

const populateAnimalSection = async () => {
  try {
    const animalSection = document.getElementById('animalSection');

    for (let i = 0; i < zoo.animalsList.length; i++) {
      // let imageDisplay;
      // try {
      //   // Attempt to get the image from the API
      //   imageDisplay = await getImagefromAPI(zoo.animalsList[i].species);
      // } catch {
      //   console.log(
      //     `YOU ARE OFFLINE could not fetch image of animal.`
      //   );
      //   imageDisplay = null;
      // }
      // let [div, idpara, namepara, speciespara, healthpara, openPara, img] = [
      //   document.createElement('div'),
      //   document.createElement('p'),
      //   document.createElement('p'),
      //   document.createElement('p'),
      //   document.createElement('p'),
      //   document.createElement('p'),
      //   document.createElement('img'),
      // ];

      // // Try to set the image to whatever comes back form the Pexels API fetch
      // // If nothing returned an API limit occured or user is offline, use a placeholder cat image.
      // try {
      //   if (imageDisplay !== null) {
      //     img.src = imageDisplay.photos[1].src.tiny;
      //   }
      //   else {
      //     throw new Error('User is offline or hit API limit sending a placeholder image...');
      //   }
      // } catch (e) {
      //   console.log(e.message);
      //   img.src = '/documents/catPlaceholder.jpg';
      // }

      // idpara.textContent = `ID: ${zoo.animalsList[i].id}`;
      // namepara.textContent = `Name: ${zoo.animalsList[i].name}`;
      // speciespara.textContent = `Species: ${zoo.animalsList[i].species}`;
      // healthpara.textContent = `Health Status: ${zoo.animalsList[i].getHealthStatus}`;
      // openPara.textContent = `Open Status: ${zoo.animalsList[i].getOpenStatus}`;

      // div.classList.add('animalCard');
      // div.id = `${zoo.animalsList[i].id}_${zoo.animalsList[i].name}`;
      // div.append(img, idpara, namepara, speciespara, healthpara, openPara);
      // animalSection.append(div);
      const AnimalCard = document.createElement('animal-card');
      AnimalCard.AssignAnimal = zoo.animalsList[i];
      animalSection.append(AnimalCard);
    }
  } catch (e) {
    console.error(e.message);
  }
};

/**
 * So the exit is set to false
 * Until user updates an animal or types in exit
 * they will keep getting prompted for an animal ID.
 */
const redrawAnimalSection = () => {
  try {
    const animalsToRemove = document.getElementsByClassName('animalCard');

    while (animalsToRemove.length > 0) {
      animalsToRemove[0].remove();
    }

    populateAnimalSection();
  } catch (e) {
    console.error(e.message);
  }
};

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
    redrawAnimalSection();
  } catch (e) {
    console.log(`Error occured trying to add an animal ${e.message}`);
  }
});

document.addEventListener('DOMContentLoaded', async () => {
  try {
    CheckAndAskNotification();
    CheckAndRegisterServiceWorker();
    // CheckCooldownAndShowLatestWeather();

    const animalFetch = await getAnimalData();
    // If the fetch returns an array and the array is a list of animals...
    zoo.animalsList = animalFetch;

    populateAnimalSection();
  } catch (e) {
    console.error(e.message);
  }
});