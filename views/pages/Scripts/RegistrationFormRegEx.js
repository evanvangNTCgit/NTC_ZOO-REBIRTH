// Regular Expressions to use for user input.
import { validateName, checkLetters } from "./RegExFuncs.js";

// Input fields for registration form.
const nameInput = document.getElementById("nameInput");
const emergencyNameInput = document.getElementById("emergencyNameInput");
const emergencyPhoneInput = document.getElementById("emergencyPhoneInput");

// Store previous input values.
let namePrevValue = nameInput.value;
let emergencyNamePrevValue = emergencyNameInput.value;
let emergencyPhonePrevValue = emergencyPhoneInput.value;

nameInput.addEventListener("input", (event) => {
  if (validateName(nameInput.value) || nameInput.value === "") {
    namePrevValue = nameInput.value;
  } else {
    nameInput.value = namePrevValue;
  }
});

emergencyNameInput.addEventListener("input", (event) => {
  if (
    validateName(emergencyNameInput.value) ||
    emergencyNameInput.value === ""
  ) {
    emergencyNamePrevValue = emergencyNameInput.value;
  } else {
    emergencyNameInput.value = emergencyNamePrevValue;
  }
});

emergencyPhoneInput.addEventListener("input", (event) => {
  if (
    !checkLetters(emergencyPhoneInput.value) ||
    emergencyPhoneInput.value === ""
  ) {
    emergencyPhonePrevValue = emergencyPhoneInput.value;
  } else {
    emergencyPhoneInput.value = emergencyPhonePrevValue;
  }
});
