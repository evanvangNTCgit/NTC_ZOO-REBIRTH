export const UserLocationComponent = class extends HTMLElement {
  constructor() {
    super();
    this.Render();
  }

  async Render() {
    const LocationSection = document.createElement("section");
    const LocationHeader = document.createElement("h1");
    const locationText = document.createElement("p");

    LocationSection.id = "clientLocation";
    LocationHeader.textContent = "Your Location:";
    locationText.id = "clientLocationText";
    locationText.textContent = "Locating your position...";

    const successfulGeoLocation = (pos) => {
      try {
        locationText.textContent = `Lat: ${pos.coords.latitude} Lon: ${pos.coords.longitude}`;
      } catch (e) {
        console.log(e.message);
      }
    };

    const locationFailure = () => {
      try {
        console.warn("Could not get Client Location.");
        locationText.textContent = "Location unavailable.";
      } catch (e) {
        console.log(e.message);
      }
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(successfulGeoLocation, locationFailure);
    } else {
      console.log("Client browser does not support geolocation");
      locationText.textContent = "Geolocation is not supported by this browser.";
    }

    const style = document.createElement("style");
    style.textContent = `
      #clientLocation {
        background-color: #f8d7da;
        padding: 10px;
        margin-bottom: 50px;
        border-radius: 6px;
      }
    `;

    const shadowRoot = this.attachShadow({ mode: "open" });
    LocationSection.append(LocationHeader, locationText);
    shadowRoot.append(style, LocationSection);
  }
};
