import { stringSanitize } from '../exports/sanitize.js';
import { validateEmail } from '../exports/validateEmail.js';
import { validatePhoneNumber } from '../exports/validatePhoneNum.js';
import { validateName } from '../exports/validateName.js';
import { properString } from '../exports/properString.js';

// Here is some obfuscation to handle submitting the contact form.
const contactFormHandling = function () {
  let userContactForm = {
    fName: '123Blank',
    email: '123Blank',
    phoneNumber: '123Blank',
    message: '123Blank',
  };

  return {
    changeFirstName: function (name) {
      try {
        name = stringSanitize(name);
        name = properString(name);
        userContactForm.fName = name;
      } catch (e) {
        console.log(`Error in changing First Name \n ${e.message}`);
      }
    },

    changeEmail: function (email) {
      try {
        email = stringSanitize(email);
        userContactForm.email = email;
      } catch (e) {
        console.log(`Error in changing Email \n ${e.message}`);
      }
    },

    changePhoneNum: function (phNum){
        try {
            if(validatePhoneNumber(phNum)){
                userContactForm.phoneNumber = phNum;
            } else {
                return;
            }
        }
        catch (e) {
            console.log(`Error in changing phone number \n ${e.message}`);
        }
    },

    changeMessage: function (message){
        try {
            message = stringSanitize(message);
            userContactForm.message = message;
        }
        catch (e) {
            console.log(`Error in changing message \n ${e.message}`);
        }
    },

    submitForm: function(){
        const form = document.getElementById('contactForm');
        form.submit();
    }
  };
};
const userSubmission = contactFormHandling();

// These are the input boxes.
const phoneNumberBox = document.getElementById('phoneNumber');
const emailBox = document.getElementById('email');
const nameBox = document.getElementById('name');
const messageBox = document.getElementById('message');

/**
 * When submitting we will grab the values of the input boxes 
 * Then have my handler cofuscation handle the rest.
 */
document.getElementById('submit-button').addEventListener(('click'), () => {
    userSubmission.changeEmail(String(emailBox.value));
    userSubmission.changeFirstName(String(nameBox.value));
    userSubmission.changeMessage(String(messageBox.value));
    userSubmission.changePhoneNum(String(phoneNumberBox.value));

    userSubmission.submitForm();
});

// This is an event listener that will properly apply some styling to warn the user before submission when they input a value here
phoneNumberBox.addEventListener('input', () => {
  if (!validatePhoneNumber(phoneNumberBox.value)) {
    phoneNumberBox.style.backgroundColor = 'red';
  } else {
    phoneNumberBox.style.backgroundColor = 'aquamarine';
  }
});

// This is an event listener that will properly apply some styling to warn the user before submission when they input a value here
emailBox.addEventListener('input', () => {
  if (!validateEmail(emailBox.value)) {
    emailBox.style.backgroundColor = 'red';
  } else {
    emailBox.style.backgroundColor = 'aquamarine';
  }
});

// This is an event listener that will properly apply some styling to warn the user before submission when they input a value here
nameBox.addEventListener('input', () => {
  if (!validateName(nameBox.value)) {
    nameBox.style.backgroundColor = 'red';
  } else {
    nameBox.style.backgroundColor = 'aquamarine';
  }
});