// This should be limited in index.js using express-rate-limit.
import { getWausauWeather } from '../openWeatherAPI-Fetch.js';

const isItWindy = (windMPH) => {
    return windMPH > 10
        ? 'It is quite windy outside'
        : 'Not much wind as of right now.';
};

export const CheckCooldownAndShowLatestWeather = async () => {
    if (!navigator.onLine) {
        const weatherHeader = document.getElementById('weatherHeader');
        const weatherPara = document.getElementById('weatherPara');
        weatherHeader.textContent = `You are currently offline`;
        weatherPara.textContent = `Please connect to an internet source for a better experience`;
        return;
    }
    try {
        const wausauWeather = await getWausauWeather();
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
    } catch (e) {
        console.warn(`Failed to fetch fresh weather: ${e.message}`);

        // Do we have a fallback in session storage?
        const cachedData = sessionStorage.getItem('LastWeatherUpdate');

        if (cachedData) {
            console.log('API limit reached. Using cached weather data.');
            const wausauWeather = JSON.parse(cachedData);
            const weatherHeader = document.getElementById('weatherHeader');
            weatherHeader.textContent = `${wausauWeather.name} Weather`;
            const weatherPara = document.getElementById('weatherPara');
            weatherPara.textContent =
                `Wausu is currently ${wausauWeather.main.temp} Degrees Farenheit, ${isItWindy(wausauWeather.wind.speed)}`;
        } else {
            // No cache available
            console.warn('No cached data found. Showing default offline message.');
            const weatherHeader = document.getElementById('weatherHeader');
            const weatherPara = document.getElementById('weatherPara');
            weatherHeader.textContent = `Weather Unavailable`;
            weatherPara.textContent = `Could not load current weather or cached data.`;
        }
    }
}

/**
 * Uses the openWeatherAPI to get information on the weather in Wausau.
 * @returns A string describing wausau weather.
 */
export const ReceiveWausauWeatherText = async () => {
    try {
        const wausauWeather = await getWausauWeather();
        // For the weather api lets store it in the session storage.
        // So the user does not need to wait 10 minutes for some sort of weather data
        sessionStorage.setItem(
            'LastWeatherUpdate',
            JSON.stringify(wausauWeather)
        );
        return `Wausu is currently ${wausauWeather.main.temp} Degrees Farenheit, ${isItWindy(wausauWeather.wind.speed)}`;
    } catch (e) {
        console.warn(`Failed to fetch fresh weather: ${e.message}`);

        // Do we have a fallback in session storage?
        const cachedData = sessionStorage.getItem('LastWeatherUpdate');

        if (cachedData) {
            console.log('API limit reached. Using cached weather data.');
            const wausauWeather = JSON.parse(cachedData);
            return `Wausu is currently ${wausauWeather.main.temp} Degrees Farenheit, ${isItWindy(wausauWeather.wind.speed)}`;
        } else {
            // No cache available
            console.warn('No cached data found. Showing default offline message.');
            return `Could not load current weather or cached data.`;
        }
    }
}