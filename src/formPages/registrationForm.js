import { stringSanitize } from "../exports/sanitize.js";
import { validateDate } from "../exports/validateDate.js";

let userForm = {
  fname: '123Blank',
  email: '123Blank',
  membershiptype: '123Blank',
  emergencyfname: '123Blank',
  emergencyemail: '123Blank',
  emergencyphonenumber: '123Blank',
};

document.addEventListener('DOMContentLoaded', () => {


    // Submit button should be last..
    // So dont let the other buttons submit form.
    const buttons = document.getElementsByTagName('button');
    for(let i = 0; i < buttons.length - 1; i++){
        buttons[i].addEventListener('click', (e) => {
            e.preventDefault();
        });
    }
});