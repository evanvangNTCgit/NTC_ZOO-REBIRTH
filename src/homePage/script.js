import { getWausauWeather } from '../exports/openWeatherAPI.js';
import { Animal } from '../exports/animalClass.js';
import { getImagefromAPI } from '../exports/getImageFromAPI.js';
import { validateID } from '../exports/validateAnimalID.js';
import { properString } from '../exports/properString.js';
import { stringSanitize } from '../exports/sanitize.js';
import { generateCSRFToken } from '../exports/generateCSRFToken.js';
import { setCooldown, checkCooldown } from '../exports/API_Cooldown.js';
import { notify } from './notify.js';
import {
  services,
  userRoles,
  sessionStorageItems,
} from '../exports/servicesEnumerations.js';
import { validateAnimalInput } from './animalInputValidation.js';
import * as zooCrud from './zooCrudFuncs.js';
import { CheckAndAskNotification } from '../exports/notificationcheck.js'
import { CheckAndRegisterServiceWorker } from '../exports/registerServiceWorker.js';
import { CheckCooldownAndShowLatestWeather } from '../exports/API_Exports/OpenWeatherAPI.js';
import { zoo } from '../exports/zooState.js';

const populateAnimalSection = async () => {
  try {
    const animalSection = document.getElementById('animalSection');

    for (let i = 0; i < zoo.animalsList.length; i++) {
      // Cant make this fetch if offline to lets try this.
      let imageDisplay;
      try {
        // Attempt to get the image from the API
        imageDisplay = await getImagefromAPI(zoo.animalsList[i].species);
      } catch {
        console.log(
          `YOU ARE OFFLINE could not fetch image of animal.`
        );
        imageDisplay = null;
      }
      let [div, idpara, namepara, speciespara, healthpara, openPara, img] = [
        document.createElement('div'),
        document.createElement('p'),
        document.createElement('p'),
        document.createElement('p'),
        document.createElement('p'),
        document.createElement('p'),
        document.createElement('img'),
      ];

      try {
        if (imageDisplay !== null) {
          img.src = imageDisplay.photos[1].src.tiny;
        }
        else {
          throw new Error('User is offline send a place holder image');
        }
      } catch (e) {
        console.log(e.message);
        img.src = '/documents/catPlaceholder.jpg';
      }

      idpara.textContent = `ID: ${zoo.animalsList[i].id}`;
      namepara.textContent = `Name: ${zoo.animalsList[i].name}`;
      speciespara.textContent = `Species: ${zoo.animalsList[i].species}`;
      healthpara.textContent = `Health Status: ${zoo.animalsList[i].getHealthStatus}`;
      openPara.textContent = `Open Status: ${zoo.animalsList[i].getOpenStatus}`;

      div.classList.add('animalCard');
      div.id = `${zoo.animalsList[i].id}_${zoo.animalsList[i].name}`;
      div.append(img, idpara, namepara, speciespara, healthpara, openPara);
      animalSection.append(div);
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
    redrawAnimalSection();
  } catch (e) {
    console.log(`Error occured trying to add an animal ${e.message}`);
  }
});

document.addEventListener('DOMContentLoaded', async () => {
  try {
    CheckAndAskNotification();
    CheckAndRegisterServiceWorker();
    CheckCooldownAndShowLatestWeather();

    // Population of animals section.
    let animal1 = new Animal(1, 'Tyson', 'Elephant');
    let animal2 = new Animal(2, 'Fury', 'Tiger');
    let animal3 = new Animal(3, 'Tai', 'Panda');
    animal3.setOpenStatus = false;
    zoo.addAnimal(animal1);
    zoo.addAnimal(animal2);
    zoo.addAnimal(animal3);
    populateAnimalSection();

    // If they dont have a token give them one.
    if (!sessionStorage.getItem(sessionStorageItems.clientAccessability)) {
      setCooldown(services.authenticationToken);
      sessionStorage.setItem(services.authenticationToken, generateCSRFToken());
      sessionStorage.setItem(
        sessionStorageItems.clientAccessability,
        userRoles.guest
      );
      document.getElementById('adminSection').classList.add('hidden');
    }

    if (checkCooldown(services.authenticationToken)) {
      // Giving user a current authentication token.
      setCooldown(services.authenticationToken);
      sessionStorage.setItem(services.authenticationToken, generateCSRFToken());
      sessionStorage.setItem(
        sessionStorageItems.clientAccessability,
        userRoles.guest
      );
      document.getElementById('adminSection').classList.add('hidden');
    } else {
      // do nothing. They already got a token.
    }
  } catch (e) {
    console.error(e.message);
  }
});