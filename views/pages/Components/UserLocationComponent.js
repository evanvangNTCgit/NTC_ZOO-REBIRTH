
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
    LocationHeader.textContent = "Your Current Location";
    locationText.id = "clientLocationText";
    locationText.textContent = "Locating your position...";

    const successfulGeoLocation = (pos) => {
      try {
        locationText.textContent =
          `Lat: ${pos.coords.latitude.toFixed(6)} | Lon: ${pos.coords.longitude.toFixed(6)}`;
      } catch (e) {
        console.log(e.message);
      }
    };

    const locationFailure = () => {
      try {
        console.warn("Could not get Client Location.");
        locationText.textContent =
          "Location unavailable. Check if location permissions are granted.";
      } catch (e) {
        console.log(e.message);
      }
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        successfulGeoLocation,
        locationFailure
      );
    } else {
      console.log("Client browser does not support geolocation");
      locationText.textContent =
        "Geolocation is not supported by this browser.";
    }

    const style = document.createElement("style");

    style.textContent = `
      #clientLocation {
        background-color: #f3f6ef;
        border: 1px solid #e2ebdc;
        border-left: 5px solid #63834f;
        padding: 20px 25px;
        border-radius: 12px;
        margin-bottom: 10px;
        width: 100%;
        box-sizing: border-box;
      }

      #clientLocation h1 {
        color: #31563a;
        font-size: 1.15rem;
        font-weight: 700;
        margin: 0 0 10px 0;
      }

      #clientLocation p {
        color: #687268;
        font-size: 0.95rem;
        line-height: 1.6;
        margin: 0;
        overflow-wrap: anywhere;
      }

      #clientLocation p::before {
        content: "📍";
        margin-right: 8px;
      }

      @media (max-width: 400px) {
        #clientLocation {
          padding: 15px;
        }

        #clientLocation h1 {
          font-size: 1rem;
        }

        #clientLocation p {
          font-size: 0.85rem;
        }
      }
    `;

    const shadowRoot = this.attachShadow({ mode: "open" });

    LocationSection.append(LocationHeader, locationText);
    shadowRoot.append(style, LocationSection);
  }
};
