import { getWausauWeather } from '../exports/openWeatherAPI.js';
import { Animal } from '../exports/animalClass.js';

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
