import { ReceiveWausauWeatherText } from "/exports/API_Exports/OpenWeatherAPI.js";

/**
 * Displays the weather for Wausau.
 *
 * Receives: Nothing
 *
 * Sends: Nothing
 *
 * Template output
 *
 * <section>
 *     <div id="weatherDiv">
 *         <h1 id="weatherHeader">Wausau Weather</h1>
 *         <p id="weatherPara">blah blah blah blah blah blah blah</p>
 *     </div>
 * </section>
 */

/**
 * Creates the Wausau weather component.
 *
 * @returns {HTMLElement} The weather section.
 */
export const WeatherComponent = async () => {
    try {
        const weatherSection = document.createElement('section');
        const weatherDiv = document.createElement('div');
        const weatherHeader = document.createElement('h1');
        const weatherPara = document.createElement('p');

        weatherDiv.id = 'weatherDiv';
        weatherHeader.id = 'weatherHeader';
        weatherPara.id = 'weatherPara';

        weatherHeader.textContent = 'Wausau Weather';

        if (!navigator.onLine) {
            weatherPara.textContent =
                'Please connect to a wifi source for accurate weather info.';
        } else {
            const weatherText = await ReceiveWausauWeatherText();
            weatherPara.textContent = weatherText;
        }

        weatherDiv.append(weatherHeader);
        weatherDiv.append(weatherPara);
        weatherSection.append(weatherDiv);

        return weatherSection;
    } catch (err) {
        console.error('Error creating weather component:', err);
    }
};