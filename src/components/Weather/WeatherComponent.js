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
 *       
 * <section>
        <div id="weatherDiv">
          <h1 id="weatherHeader">Wausau Weather</h1>
          <p id="weatherPara">blah blah blah blah blah blah blah</p>
        </div>
      </section>
 */

export class WeatherComponent extends HTMLElement {
    constructor() {
        super();
        this.render();
    }

    async render() {

        if (!navigator.onLine) {
            this.innerHTML = `
      <section>
        <div id="weatherDiv">
          <h1 id="weatherHeader">Wausau Weather</h1>
          <p id="weatherPara">Please connect to a wifi source for accurate weather info.</p>
        </div>
      </section>
            `
        } else {

            const weatherText = await ReceiveWausauWeatherText();

            this.innerHTML = `
      <section>
        <div id="weatherDiv">
          <h1 id="weatherHeader">Wausau Weather</h1>
          <p id="weatherPara">${weatherText}</p>
        </div>
      </section>
        `
        }
    }
}