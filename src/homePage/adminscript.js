import { notify } from './notify.js';
import {
  services,
  userRoles,
  sessionStorageItems,
} from '../exports/servicesEnumerations.js';
import * as zooCrud from './zooCrudFuncs.js';
import { zoo } from '../exports/zooState.js';
import { getImagefromAPI } from '../exports/API_Exports/getImageFromAPI.js';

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

document.getElementById('liveGuestCount').addEventListener('click', () => {
  window.location.href = '/liveVisitorCount';
});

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
 * Redraws all of the animal cards on the home page.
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
    if (animalID === 'exit') {
      exit = true;
      return;
    }

    let animal = findAnimalById(Number(animalID));
    if (!animal) {
      alert('Not a valid ID of an animal please try again.');
    } else {
      const newHealthStatus = prompt(
        `What is ${animal.name} new health status?`
      );
      zooCrud.updateAnAnimalInTheZoo(zoo, animal);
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

const populateAnimalSection = async () => {
  try {
    const animalSection = document.getElementById('animalSection');

    for (let i = 0; i < zoo.animalsList.length; i++) {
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

      // Try to set the image to whatever comes back form the Pexels API fetch
      // If nothing returned an API limit occured or user is offline, use a placeholder cat image.
      try {
        if (imageDisplay !== null) {
          img.src = imageDisplay.photos[1].src.tiny;
        }
        else {
          throw new Error('User is offline or hit API limit sending a placeholder image...');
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