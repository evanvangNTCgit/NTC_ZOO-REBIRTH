import { getWausauWeather } from '../exports/openWeatherAPI.js';
import { Animal } from '../exports/animalClass.js';
import { getImagefromAPI } from '../exports/getImageFromAPI.js';
import { validateID } from '../exports/validateAnimalID.js';
import { validateName } from '../exports/validateName.js';
import { validateSpecies } from '../exports/validateSpecies.js';
import { properString } from '../exports/properString.js';
import { stringSanitize } from '../exports/sanitize.js';
import { generateCSRFToken } from '../exports/generateCSRFToken.js';
import { setCooldown, checkCooldown } from '../exports/API_Cooldown.js';
import { services } from '../exports/servicesEnumerations.js';

console.log('Admin functionality is now in the footer!');

// The global zoo object
const zoo = {
  animalsList: [],
  addAnimal: (animal) => {
    if (!animal?.name || !animal?.species)
      throw new Error('Invalid animal data');
    zoo.animalsList.push(animal);
  },
  openStatus: true,
  toggleZooStatus: () => {
    zoo.openStatus === true
      ? (zoo.openStatus = false)
      : (zoo.openStatus = true);
  },
  getOpenStatus: () => {
    return zoo.openStatus;
  },
  visitorCount: 0,
  admitVisitor: () => {
    zoo.visitorCount += 1;
  },
};

// TODO:
// Add the admin stuff.
document.getElementById('adminFunctionButton').addEventListener('click', () => {
  const nonAdminDoms = document.getElementsByClassName('nonAdmin');

  for (let i = 0; i < nonAdminDoms.length; i++) {
    nonAdminDoms[i].classList.contains('hidden')
      ? nonAdminDoms[i].classList.remove('hidden')
      : nonAdminDoms[i].classList.add('hidden');
  }
});

const populateAnimalSection = async () => {
  try {
    const animalSection = document.getElementById('animalSection');

    for (let i = 0; i < zoo.animalsList.length; i++) {
      const imageDisplay = await getImagefromAPI(zoo.animalsList[i].species);
      let [div, idpara, namepara, speciespara, healthpara, img] = [
        document.createElement('div'),
        document.createElement('p'),
        document.createElement('p'),
        document.createElement('p'),
        document.createElement('p'),
        document.createElement('img'),
      ];

      try {
        img.src = imageDisplay.photos[1].src.medium;
      } catch (e) {
        console.log(e.message);
        img.src = '../../documents/catPlaceholder.jpg';
      }

      idpara.textContent = `ID: ${zoo.animalsList[i].id}`;
      namepara.textContent = `Name: ${zoo.animalsList[i].name}`;
      speciespara.textContent = `Species: ${zoo.animalsList[i].species}`;
      healthpara.textContent = `Health Status: ${zoo.animalsList[i].getHealthStatus}`;

      div.classList.add('animalCard');
      div.append(img, idpara, namepara, speciespara, healthpara);
      animalSection.append(div);
    }
  } catch (e) {
    console.error(e.message);
  }
};

const redrawAnimalSection = () => {
    try {
    const animalsToRemove = document.getElementsByClassName('animalCard');
    console.table(animalsToRemove);

    // for(let i = 0; i < animalsToRemove.length; i++){
    //     animalsToRemove[i].remove();
    // }
    while(animalsToRemove.length > 0) {
        animalsToRemove[0].remove();
    }

    populateAnimalSection();
}
catch (e) {
    console.error(e.message);
}
}

document.getElementById('addAnimalButton').addEventListener('click', () => {
    // Validating user inputted ID:
    if(!validateID(document.getElementById('idInput').value, zoo.animalsList)){
        return;
    }

    let newAniID = document.getElementById('idInput').value;
    let newAniSpc = properString(stringSanitize(document.getElementById('speciesInput').value));
    let newAniName = properString(stringSanitize(document.getElementById('nameInput').value));
    // let newAniH_St = properString(stringSanitize(document.getElementById('healthStatusInput').value));

    let newAnimal = new Animal(Number(newAniID), newAniName, newAniSpc);

    zoo.addAnimal(newAnimal);

    redrawAnimalSection();
});

document.addEventListener('DOMContentLoaded', async () => {
  try {
    // Weather Section.
    // TODO
    // MAKE A COOL DOWN FOR API CALLS
    // Uncomment this when ready to turn in..
    // const isItWindy = (windMPH) => {
    //   return windMPH > 10
    //     ? 'It is quite windy outside'
    //     : 'Not much wind as of right now.';
    // };
    // const wausauWeather = await getWausauWeather;
    // console.log('Weather data:', wausauWeather);
    // const weatherHeader = document.getElementById('weatherHeader');
    // weatherHeader.textContent = `${wausauWeather.name} Weather`;
    // const weatherPara = document.getElementById('weatherPara');
    // weatherPara.textContent = `Wausu is currently ${
    //   wausauWeather.main.temp
    // } Degrees Farenheit, ${isItWindy(wausauWeather.wind.speed)}`;

    // Population of animals section.
    console.log(sessionStorage);
    console.log('Admin ID: 1084326');
    let animal1 = new Animal(1, 'Tyson', 'Elephant');
    let animal2 = new Animal(2, 'Fury', 'Tiger');
    let animal3 = new Animal(3, 'Tai', 'Panda');
    zoo.addAnimal(animal1);
    zoo.addAnimal(animal2);
    zoo.addAnimal(animal3);
    populateAnimalSection();
  } catch (e) {
    console.error(e.message);
  }
});

document
  .getElementById('admitGuestButton')
  .addEventListener('click', zoo.admitVisitor());

document.getElementById('toggleZooStatus').addEventListener('click', () => {
  zoo.toggleZooStatus();

  if (zoo.getOpenStatus()) {
    document.getElementById('toggleZooStatus').textContent = 'Close Zoo';
  } else {
    document.getElementById('toggleZooStatus').textContent = 'Open Zoo';
  }
});