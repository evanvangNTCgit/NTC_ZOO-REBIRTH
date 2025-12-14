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

    // It automatically admits two for zoo start up.
    // Sprint C2: NTC Zoo Tracking visitors:
    fetch('/admitVisitor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ zooOperation: 'admitted a new visitor' }),
    });
  },
  getAnimalHealthStatusCurrently: () => {
    let returnText = '';
    zoo.animalsList.forEach((a) => {
      returnText += `Health Status for ${a.name} the ${a.species}: ${a.getHealthStatus}|| `;
    });

    return returnText;
  },
};

const populateAnimalSection = async () => {
  try {
    const animalSection = document.getElementById('animalSection');

    for (let i = 0; i < zoo.animalsList.length; i++) {
      // const imageDisplay = await getImagefromAPI(zoo.animalsList[i].species)
      // .catch(() => {
      //   return '/documents/catPlaceholder.jpg';
      // });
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
        if(imageDisplay !== null){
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
    // Validating user inputted ID:
    if (
      !validateID(document.getElementById('idInput').value, zoo.animalsList)
    ) {
      return;
    }

    let newAniID = document.getElementById('idInput').value;
    let newAniSpc = properString(
      stringSanitize(document.getElementById('speciesInput').value)
    );
    let newAniName = properString(
      stringSanitize(document.getElementById('nameInput').value)
    );
    // let newAniH_St = properString(stringSanitize(document.getElementById('healthStatusInput').value));

    let newAnimal = new Animal(Number(newAniID), newAniName, newAniSpc);

    // getting the open status checkbox value;
    // If its checked they are open if not checked, then not open.
    const openStatusInput = document.getElementById('openStatusInput');
    openStatusInput.checked
      ? (newAnimal.setOpenStatus = true)
      : (newAnimal.setOpenStatus = false);

    // Lastly grabbing the animal Health Status.
    let healthStatusInput = document.getElementById('healthStatusInput').value;
    healthStatusInput = stringSanitize(healthStatusInput);
    healthStatusInput = properString(String(healthStatusInput));
    // And setting it.
    newAnimal.setHealthstatus = healthStatusInput;

    zoo.addAnimal(newAnimal);
    redrawAnimalSection();
  } catch (e) {
    console.log(`Error occured trying to add an animal ${e.message}`);
  }
});

document.addEventListener('DOMContentLoaded', async () => {
  try {
    // Service Worker Registration
    const registerServiceWorker = async () => {
      try {
        // Check if service workers are supported
        if ('serviceWorker' in navigator) {
          const registration = await navigator.serviceWorker.register('/sw.js');
          console.log('Service Worker registered:', registration);
        } else {
          console.log('Service Workers are not supported in this browser.');
        }
      } catch (error) {
        console.error('Service Worker registration failed:', error);
      }
    };
    if ('serviceWorker' in navigator) {
      registerServiceWorker();
    }

    const askForNotification = () => {
      try {
        Notification.requestPermission((status) => {
          console.log('Notification permission status:', status);
        });
      } catch (e) {
        console.log('Error happened requesting for notification Permission', e);
      }
    };
    // Check for notification support.
    if ('Notification' in window) {
      askForNotification();
    } else {
      console.log('Notifications are not supported by this browser.');
    }

    const isItWindy = (windMPH) => {
      return windMPH > 10
        ? 'It is quite windy outside'
        : 'Not much wind as of right now.';
    };
    // Cant make this fetch if offline so lets wrap it in a try catch and have it hard code to just connect to the internet.
    try {
      if (checkCooldown(services.openWeather)) {
        const wausauWeather = await getWausauWeather;
        setCooldown(services.openWeather);
        // For the weather api lets store it in the session storage.
        // So the user does not need to wait 10 minutes for some sort of weather data
        sessionStorage.setItem(
          'LastWeatherUpdate',
          JSON.stringify(wausauWeather)
        );
        console.log('Weather data:', wausauWeather);
        const weatherHeader = document.getElementById('weatherHeader');
        weatherHeader.textContent = `${wausauWeather.name} Weather`;
        const weatherPara = document.getElementById('weatherPara');
        weatherPara.textContent = `Wausu is currently ${
          wausauWeather.main.temp
        } Degrees Farenheit, ${isItWindy(wausauWeather.wind.speed)}`;
      } else {
        const wausauWeather = JSON.parse(
          sessionStorage.getItem('LastWeatherUpdate')
        );
        console.log('Weather data:', wausauWeather);
        const weatherHeader = document.getElementById('weatherHeader');
        weatherHeader.textContent = `${wausauWeather.name} Weather`;
        const weatherPara = document.getElementById('weatherPara');
        weatherPara.textContent = `Wausu is currently ${
          wausauWeather.main.temp
        } Degrees Farenheit, ${isItWindy(wausauWeather.wind.speed)}`;
      }
    } catch {
      const weatherHeader = document.getElementById('weatherHeader');
      const weatherPara = document.getElementById('weatherPara');
      weatherHeader.textContent = `You are currently offline`;
      weatherPara.textContent = `Please connect to an internet source for a better experience`;
    }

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

// Filling out data in admin section.
const filloutAdminInformaiton = () => {
  const adminOpenStatus = document.getElementById('adminopenstatus');
  const adminGuestCount = document.getElementById('adminguestcount');
  const adminZooList = document.getElementById('adminzoolist');

  if (zoo.getOpenStatus()) {
    adminOpenStatus.innerText = 'Zoo is open';
  } else {
    adminOpenStatus.innerText = 'Zoo is closed';
  }

  adminGuestCount.innerText = `Current Guest Count ${zoo.visitorCount}`;

  const animalListForAdmin = () => {
    let text = '';
    zoo.animalsList.forEach((a) => {
      text += `ID: ${a.id} || Name: ${a.name} || Species: ${a.species}\n`;
    });

    return text;
  };
  adminZooList.innerText = animalListForAdmin();
};
document.getElementById('adminFunctionButton').addEventListener('click', () => {
  // Prevent non-admins from accessing
  const userRole = sessionStorage.getItem(
    sessionStorageItems.clientAccessability
  );
  if (userRole !== userRoles.admin) {
    return;
  }

  const adminSection = document.getElementById('adminSection');
  const nonAdmin = document.getElementsByClassName('nonAdmin');
  const dashBoardOpen = !adminSection.classList.contains('hidden');

  if (dashBoardOpen) {
    // Closing dashboard
    adminSection.classList.add('hidden');

    for (let i = 0; i < nonAdmin.length; i++) {
      nonAdmin[i].classList.remove('hidden');
    }
  } else {
    // Opening dashboard
    adminSection.classList.remove('hidden');
    filloutAdminInformaiton();

    for (let i = 0; i < nonAdmin.length; i++) {
      nonAdmin[i].classList.add('hidden');
    }
  }
});

document
  .getElementById('admitGuestButton')
  .addEventListener('click', zoo.admitVisitor);

// Sprint C2: NTC Zoo Part 2 a route for live visitor tracking
/**
 * This anonymous function will route the user into the live visitor tracking area
 */
document.getElementById('liveGuestCount').addEventListener('click', () => {
  window.location.href = '/liveVisitorCount';
});

// Sprint C2: NTC Zoo Part 2 a route for live animal health tracking
document
  .getElementById('currentHealthTracking')
  .addEventListener('click', () => {
    // Posting the current animals list of the zoo.
    fetch('/currentAnimalHealthTracking', {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: zoo.getAnimalHealthStatusCurrently(),
    });

    window.location.href = '/currentAnimalHealthTracking';
  });

document.getElementById('toggleZooStatus').addEventListener('click', () => {
  zoo.toggleZooStatus();

  if (zoo.getOpenStatus()) {
    document.getElementById('toggleZooStatus').textContent = 'Close Zoo';
  } else {
    document.getElementById('toggleZooStatus').textContent = 'Open Zoo';
  }
});

const adminIDInput = document.getElementById('adminID');
document.getElementById('adminLogIn').addEventListener('click', () => {
  adminIDInput.classList.contains('hidden')
    ? adminIDInput.classList.remove('hidden')
    : adminIDInput.classList.add('hidden');
});

adminIDInput.addEventListener('input', () => {
  if (Number(adminIDInput.value) === 1084326) {
    let currentToken = sessionStorage.getItem(services.authenticationToken);

    let adminTag = 'A123';
    let restOfToken = currentToken.substring(4);

    sessionStorage.setItem(
      sessionStorageItems.clientAccessability,
      userRoles.admin
    );
    sessionStorage.setItem(
      services.authenticationToken,
      adminTag + restOfToken
    );
    console.log(sessionStorage);

    window.alert('Welcome Admin!');
  }
});

/**
 * Finds the animal in the zoo of a particular ID.
 * @param {Id of animal to find} id
 * @returns The animal if an ID matches or false if no animal matches ID provided in parameter
 */
const findAnimalById = function (id) {
  const list = zoo.animalsList;

  for (let i = 0; i < list.length; i++) {
    if (Number(list[i].id) === Number(id)) {
      return list[i];
    }
  }

  return false;
};

/**
 * The following buttons are for filtering the animals by open status.
 * We have two open statuses open and closed
 * Along with an option to see all animals regardless of open status.
 *
 * For all functions we will grab all DOMS with class animalCard (since it is only for the animal cards)
 * Then see their ID and check if that animal is open or not.
 */

// animal div ID ex: 23_Evan
const openAnimals = function () {
  try {
    // This should all be divs with IDs.
    const animalCards = document.querySelectorAll('.animalCard');

    animalCards.forEach((a) => {
      // This is a method that can use regex to find letters and take them out with a blank string and retunr just the number (as a string thus we cast it to a number).
      // console.log(Number(a.id.replace(/\D/g, '')));
      const animalID = Number(a.id.replace(/\D/g, ''));

      // Finding that animal and next seeing if it is open or not.
      let animalFound = findAnimalById(animalID);

      if (animalFound.getOpenStatus === 'Open') {
        a.classList.remove('hidden');
      } else {
        a.classList.add('hidden');
      }
    });
  } catch (e) {
    console.log(`Error in trying to find only open animals \n ${e.message}`);
  }
};

const closedAnimals = function () {
  try {
    // This should all be divs with IDs.
    const animalCards = document.querySelectorAll('.animalCard');

    animalCards.forEach((a) => {
      // This is a method that can use regex to find letters and take them out with a blank string and retunr just the number.
      // console.log(Number(a.id.replace(/\D/g, '')));

      const animalID = Number(a.id.replace(/\D/g, ''));

      // Finding that animal and next seeing if it is open or not.
      let animalFound = findAnimalById(animalID);

      if (animalFound.getOpenStatus === 'Closed') {
        a.classList.remove('hidden');
      } else {
        a.classList.add('hidden');
      }
    });
  } catch (e) {
    console.log(`Error in trying to find only closed animals \n ${e.message}`);
  }
};

const allAnimals = function () {
  try {
    // This should all be divs with IDs.
    const animalCards = document.querySelectorAll('.animalCard');

    animalCards.forEach((a) => {
      a.classList.remove('hidden');
    });
  } catch (e) {
    console.log(`Error in trying to find all animals \n ${e.message}`);
  }
};

/**
 * And now I can add this functionality to the buttons.
 */

document
  .getElementById('openAnimalsFilter')
  .addEventListener('click', openAnimals);
document
  .getElementById('closedAnimalsFilter')
  .addEventListener('click', closedAnimals);
document
  .getElementById('allAnimalsFilter')
  .addEventListener('click', allAnimals);

// And here is a function that will give admin an ability to update an animals health status
const updateHealthAnimalStatus = function () {
  // We can double check role status here
  // Prevent non-admins from accessing
  const userRole = sessionStorage.getItem(
    sessionStorageItems.clientAccessability
  );
  if (userRole !== userRoles.admin) {
    document.getElementById('adminSection').classList.add('hidden');
    return;
  }

  /**
   * So the exit is set to false
   * Until user updates an animal or types in exit
   * they will keep getting prompted for an animal ID.
   */
  let exit = false;
  while (!exit) {
    let animalID = prompt(
      'What is the ID of the animal you wish to change \n type exit to exit.'
    );

    let animal = findAnimalById(Number(animalID));
    if (animalID === 'exit') {
      exit = true;
      return;
    }
    if (!animal) {
      alert('Not a valid ID of an animal please try again.');
    } else {
      const newHealthStatus = prompt(
        `What is ${animal.name} new health status?`
      );
      fetch('/animalHealthStatusUpdate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          zooOperation: `animal health status was changed for ID: ${animal.id} ${animal.name} From ${animal.getHealthStatus} to ${newHealthStatus}`,
        }),
      });

      animal.setHealthstatus = newHealthStatus;
      const options = {
        icon: 'icon-192x192.png',
        data: {
          timestamp: Date.now(),
        },
      };
      notify(`Successfully Changed Health Status for ${animal.name}`, options);

      exit = true;
      redrawAnimalSection();
    }
  }
};

document
  .getElementById('updateAnimalHealthStatus')
  .addEventListener('click', updateHealthAnimalStatus);

const test = () => {
  notify('This worked', null);
};
document.getElementById('testing').addEventListener('click', test);
