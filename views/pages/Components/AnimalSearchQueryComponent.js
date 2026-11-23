export const AnimalSearchQueryComponent = class extends HTMLElement {
  constructor() {
    super();
    this.Render();
  }

  async Render() {
    const queryDiv = document.createElement("div");
    const queryHeader = document.createElement("h2");
    const queryForm = document.createElement("form");
    const queryInput = document.createElement("input");

    queryDiv.id = 'SearchAnimalDiv';

    queryForm.appendChild(queryInput);

    queryHeader.textContent = "Search Our Animals";

    queryInput.id = "animalSearchInput";
    queryInput.placeholder = "Search for an animal";

    // Search query styling
    const style = document.createElement("style");
    style.textContent = `
    #SearchAnimalDiv{
    justify-items: center;
    }
    `;

    // Event handler for user search input...
    queryInput.addEventListener("input", () => {
      console.log(`Searching for ${queryInput.value}`);
      try {
        // Get the users text input.
        // And only show the animals whos names include the users input.
        const userInput = queryInput.value;
        const animCards = document.getElementsByClassName("animalCard");

        for (let i = 0; i < animCards.length; i++) {
          // When hiding the animal card whitespace is left behind.
          // Hide the parent div.
          // Also show all cards if input is blank.
          const animalCard = animCards[i];
          const animalColumn = animalCard.parentElement;
          if (
            userInput === "" ||
            animalCard.dataset.name.VangStartsWith(userInput)
          ) {
            animalColumn.classList.remove("hiddenVang");
          } else {
            animalColumn.classList.add("hiddenVang");
          }
        }
      } catch (err) {
        console.error(`Error trying to query for animal: ${err}`);
      }
    });

    const shadowRoot = this.attachShadow({ mode: "open" });

    queryDiv.appendChild(queryHeader);
    queryDiv.appendChild(queryForm);

    shadowRoot.append(style, queryDiv);
  }
};

// To showcase my JS string manipulateion skills I will make my own StartsWith() method.
// To go in the string prototype.
// For uniqueness mine is case-insensitive.
Object.defineProperty(String.prototype, "VangStartsWith", {
  // Function that is ran in the method extension.
  value: function (s) {
    if (typeof s !== "string" || typeof this !== "string") {
      throw new Error("String input only for string.VangStartsWith(foo)");
    }
    const thisStringValue = String(this).toUpperCase();
    const comparison = s.toUpperCase();

    if (thisStringValue.length < s) {
      return false;
    }

    for (let i = 0; i < s.length; i++) {
      if (thisStringValue[i] !== comparison[i]) {
        return false;
      }
    }

    return true;
  },
  writable: true,
  configurable: true,
  enumerable: false,
});
