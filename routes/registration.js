const express = require("express");

const router = express.Router();

// Will give check and validation function for user Posts
// Mainly when they post a registration form.
const { check, validationResult } = require("express-validator");

const validations = [
  check("name")
    .trim()
    .isLength({ min: 2 })
    .escape()
    .withMessage("A name is required. At least 2 characters"),
  check("email")
    .trim()
    .isEmail()
    .normalizeEmail()
    .withMessage("A valid email address is required"),
  check("membershipType")
    .trim()
    .isLength({ min: 1 })
    .withMessage("Please select a membership option"),
  check("startdate").trim().notEmpty().withMessage("A start date is required"),
  check("emergencyname")
    .trim()
    .isLength({ min: 2 })
    .escape()
    .withMessage("An emergency contact name is required"),
  check("emergencyemail")
    .trim()
    .isEmail()
    .normalizeEmail()
    .withMessage("A valid emergency contact email is required"),
  check("emergencyphone")
    .trim()
    .isMobilePhone()
    .withMessage("A valid emergency contact phone number is required"),
];

module.exports = (params) => {
  const { _registrationService } = params;

  router.get("/", async (req, res, next) => {
    try {
      // If there are any errors return that otherwise false...
      const errors = req.session.registration
        ? req.session.registration.errors
        : false;

      // If there are any success message return that otherwise false...
      const message = req.session.registration
        ? req.session.registration.message
        : false;

      req.session.registration = {};
      return res.render("layout/index", {
        pageTitle: "Registration",
        template: "registration",
        errors,
        message,
      });
    } catch (err) {
      return next(err);
    }
  });

  router.post("/", validations, async (req, res, next) => {
    try {
      req.session.registration = {};

      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        req.session.registration = {
          errors: errors.array(),
        };
        return res.redirect("/registration");
      }

      const { name, email, membershipType, startdate } = req.body;
      const { emergencyname, emergencyemail, emergencyphone } = req.body;

      // const result = await _registrationService.registerMember(
      //   name,
      //   email,
      //   membershipType,
      //   startdate,
      //   emergencyname,
      //   emergencyemail,
      //   emergencyphone,
      // );

      // if (result.success) {
      //   req.session.registration = {
      //     message: "Successfully added member",
      //   };
      // } else {
      //   console.log(result.errors);
      //   req.session.registration = {
      //     errors: [{ msg: `${result.message}` }],
      //     message: false,
      //   };
      // }
      return res.redirect("/registration");
    } catch (err) {
      return next(err);
    }
  });

  return router;
};
