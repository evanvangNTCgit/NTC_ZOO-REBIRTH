import { stringSanitize } from '../exports/sanitize.js';
import { validateDate } from '../exports/validateDate.js';
import { properString } from '../exports/properString.js';

const userFormHandling = function () {
  let userForm = {
    fname: '123Blank',
    email: '123Blank',
    startDate: '123Blank',
    membershiptype: '123Blank',
    emergencyfname: '123Blank',
    emergencyemail: '123Blank',
    emergencyphonenumber: '123Blank',
  };

  return {
    changeFirstName: function (name) {
      try {
        name = stringSanitize(name);
        name = properString(name);
        userForm.fname = name;
      } catch (e) {
        console.log(`Error in changing First Name \n ${e.message}`);
      }
    },

    changeEmail: function (email) {
      try {
        email = stringSanitize(email);
        email = properString(email);
        userForm.email = email;
      } catch (e) {
        console.log(`Error in changing email \n ${e.message}`);
      }
    },

    changeStartDate: function (dateInMilliseconds) {
      try {
        if (validateDate(dateInMilliseconds)) {
          // Since it was passed in as milliseconds change it back to date obj
          // userForm.startDate = String(Date(date));
          let date = Date(dateInMilliseconds);

          userForm.startDate = String(date);
        } else {
          return false;
        }
      } catch (e) {
        console.log(`Error in changing start date \n ${e.message}`);
      }
    },

    changeMembershipType: function (membershiptype) {
      try {
        userForm.membershiptype = membershiptype;
      } catch (e) {
        console.log(`Error in changing membership type \n ${e.message}`);
      }
    },

    changeEFirstName: function (name) {
      try {
        name = stringSanitize(name);
        name = properString(name);
        userForm.emergencyfname = name;
      } catch (e) {
        console.log(`Error in changing emergency First Name \n ${e.message}`);
      }
    },

    changeEEmail: function (email) {
      try {
        email = stringSanitize(email);
        email = properString(email);
        userForm.emergencyemail = email;
      } catch (e) {
        console.log(`Error in changing emergency email \n ${e.message}`);
      }
    },

    changeEPhoneNum: function (number) {
      try {
        userForm.emergencyphonenumber = number;
      } catch (e) {
        console.log(`Error in changing Emergency phone number \n ${e.message}`);
      }
    },

    printOutUserForm: function () {
      console.table(userForm);
    },

    submitForm: function () {
      const form = document.getElementById('membershipForm');
      form.submit();
    },
  };
};
let userSubmission = userFormHandling();

document.getElementById('submit-button').addEventListener('click', (e) => {
  try {
    e.preventDefault();
    // Grabbing all the inputs from the HTML.
    const fnameInput = document.getElementById('fname').value;
    const emailInput = document.getElementById('email').value;
    const startDateInput = document.getElementById('startdate').valueAsDate;
    const emergencyfname = document.getElementById('emergencyfname').value;
    const emergencyemail = document.getElementById('emergencyemail').value;
    const emergencyphonenumber = document.getElementById(
      'emergencyphonenumber'
    ).value;

    // Sanitization happens in my userFormHandling confuscation so we can just set it here.
    userSubmission.changeFirstName(String(fnameInput));
    userSubmission.changeEmail(String(emailInput));
    userSubmission.changeStartDate(startDateInput.getTime());
    userSubmission.changeEFirstName(String(emergencyfname));
    userSubmission.changeEEmail(String(emergencyemail));
    userSubmission.changeEPhoneNum(String(emergencyphonenumber));

    userSubmission.printOutUserForm();

    userSubmission.submitForm();
  } catch (e) {
    console.log(`Error in submitting registration form \n ${e.message}`);
  }
});
const individualselectionBTN = document.getElementById('individualselection');
const familyselectionBTN = document.getElementById('familyselection');
const seniorSelectionBTN = document.getElementById('seniorSelection');

/**
 * This function will change the membership button selection coloring accoring to user selection.
 * @param {Membership user wishes to register to} membership
 */
const handleMembershipChange = function (membership) {
  switch (membership) {
    case membershipValue.individual:
      individualselectionBTN.style.backgroundColor = 'green';
      familyselectionBTN.style.backgroundColor = 'white';
      seniorSelectionBTN.style.backgroundColor = 'white';
      break;
    case membershipValue.family:
      individualselectionBTN.style.backgroundColor = 'white';
      familyselectionBTN.style.backgroundColor = 'green';
      seniorSelectionBTN.style.backgroundColor = 'white';
      break;
    case membershipValue.senior:
      individualselectionBTN.style.backgroundColor = 'white';
      familyselectionBTN.style.backgroundColor = 'white';
      seniorSelectionBTN.style.backgroundColor = 'green';
      break;
  }
};

// These are the membership selection buttons.
// First I will make an enumeration of the only membership values available.
// Then on click it will change the userform membership to that value.
const membershipValue = {
  individual: 'Individual',
  family: 'Family',
  senior: 'Senior',
};

individualselectionBTN.addEventListener('click', () => {
  userSubmission.changeMembershipType(membershipValue.individual);
  handleMembershipChange(membershipValue.individual);
});

familyselectionBTN.addEventListener('click', () => {
  userSubmission.changeMembershipType(membershipValue.family);
  handleMembershipChange(membershipValue.family);
});

seniorSelectionBTN.addEventListener('click', () => {
  userSubmission.changeMembershipType(membershipValue.senior);
  handleMembershipChange(membershipValue.senior);
});

document.addEventListener('DOMContentLoaded', () => {
  try {
    try {
      // Submit button should be last..
      // So dont let the other buttons submit form.
      const buttons = document.getElementsByTagName('button');
      for (let i = 0; i < buttons.length; i++) {
        buttons[i].addEventListener('click', (e) => {
          e.preventDefault();
        });
      }
    } catch (e) {
      throw new Error(
        `Error in preveting default event of non submission buttons \n ${e.message}`
      );
    }
  } catch (e) {
    console.log(e.message);
  }
});
