// This should be limited in index.js using express-rate-limit.
import { getWausauWeather } from '../openWeatherAPI.js';

const isItWindy = (windMPH) => {
    return windMPH > 10
        ? 'It is quite windy outside'
        : 'Not much wind as of right now.';
};

export const CheckCooldownAndShowLatestWeather = async () => {
    // Cant make this fetch if offline so lets wrap it in a try catch and have it hard code to just connect to the internet.
    try {
        const wausauWeather = await getWausauWeather;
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
        weatherPara.textContent =
            `Wausu is currently ${wausauWeather.main.temp} Degrees Farenheit, ${isItWindy(wausauWeather.wind.speed)}`;
        // const wausauWeather = JSON.parse(
        //     sessionStorage.getItem('LastWeatherUpdate')
        // );
        // console.log('Weather data:', wausauWeather);
        // const weatherHeader = document.getElementById('weatherHeader');
        // weatherHeader.textContent = `${wausauWeather.name} Weather`;
        // const weatherPara = document.getElementById('weatherPara');
        // weatherPara.textContent = `Wausu is currently ${wausauWeather.main.temp
        //     } Degrees Farenheit, ${isItWindy(wausauWeather.wind.speed)}`;
    } catch (e) {
        console.warn(`Failed a weather catch ${e}`);
        const weatherHeader = document.getElementById('weatherHeader');
        const weatherPara = document.getElementById('weatherPara');
        weatherHeader.textContent = `You are currently offline`;
        weatherPara.textContent = `Please connect to an internet source for a better experience`;
    }
}