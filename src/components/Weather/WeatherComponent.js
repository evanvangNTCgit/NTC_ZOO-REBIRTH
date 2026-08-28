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
export const WeatherComponent = class extends HTMLElement {
    constructor() {
        super();

        this.Render();
    };

    async Render() {
        const weatherDiv = document.createElement('div');
        const weatherHeader = document.createElement('h1');
        const weatherPara = document.createElement('p');

        weatherDiv.id = 'weatherDiv';
        weatherHeader.id = 'weatherHeader';
        weatherPara.id = 'weatherPara';

        weatherHeader.textContent = 'Wausau Weather';

        try {
            if (!navigator.onLine) {
                weatherPara.textContent =
                    'Please connect to a wifi source for accurate weather info.';
            } else {
                const weatherText = await ReceiveWausauWeatherText();
                weatherPara.textContent = weatherText;
            }

            weatherDiv.append(weatherHeader);
            weatherDiv.append(weatherPara);
        }
        catch (err) {
            console.error('Error trying to fetch weather data: ', err);

            weatherPara.textContent = 'Error fetching data info. Please try again later.'

            weatherDiv.append(weatherHeader);
            weatherDiv.append(weatherPara);
        }

        const style = document.createElement('style');
        style.textContent = `
#weatherDiv {
  background-color: rgba(0, 128, 0, 0.5);
  padding: 5px;
}
    #weatherHeader {
        padding: 5px;
        color: white;
        margin: 0;
    }
    #weatherPara {
        color: white;
    }
`;

        const shadowRoot = this.attachShadow({ mode: 'open' });
        shadowRoot.append(style);
        shadowRoot.append(weatherDiv);
    }
}