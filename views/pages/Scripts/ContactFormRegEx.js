// Regular Expressions to use for each input.
import {
  validateName,
  validateEmail,
  validateMessage,
  checkLetters,
} from "./RegExFuncs.js";

// The form inputs.
const nameInput = document.getElementById("nameInput");
// const emailInput = document.getElementById("emailInput");
const phoneInput = document.getElementById("phoneInput");
const msgInput = document.getElementById("messageInput");

// Store the previous input values.
let namePrevValue = nameInput.value;
// let emailPrevValue = emailInput.value;
let phonePrevValue = phoneInput.value;
let msgPrevValue = msgInput.value;

// Attach event listeners to each input field.
nameInput.addEventListener("input", (event) => {
  if (validateName(nameInput.value) || nameInput.value === "") {
    namePrevValue = nameInput.value;
  } else {
    nameInput.value = namePrevValue;
  }
});

// Have realized now that you cant really verify email as they enter it...
// emailInput.addEventListener("input", (event) => {
//   if (!validateEmail(emailInput.value)) {
//     emailInput.value = emailPrevValue;
//   } else {
//     emailPrevValue = emailInput.value;
//   }
// });

// Have realized now that you cant really verify phone # as they enter it...
// Will just check for letters.
phoneInput.addEventListener("input", (event) => {
  if (!checkLetters(phoneInput.value) || phoneInput.value === "") {
    phonePrevValue = phoneInput.value;
  } else {
    phoneInput.value = phonePrevValue;
  }
});

msgInput.addEventListener("input", (event) => {
  if (validateMessage(msgInput.value) || msgInput.value === "") {
    msgPrevValue = msgInput.value;
  } else {
    msgInput.value = msgPrevValue;
  }
});
