const express = require("express");

const router = express.Router();

// Will give check and validation function for user Posts
// Mainly when they post a contact me form.
const { check, validationResult } = require("express-validator");

// Array of validations for checking user Post contact me form
const validations = [
  check("name")
    .trim()
    .isLength({ min: 2 })
    .escape()
    .withMessage("A name is required. Atleast 2 characters"),
  check("email")
    .trim()
    .isEmail()
    .normalizeEmail()
    .withMessage("A valid email address is required"),
  check("phone")
    .trim()
    .isMobilePhone()
    .withMessage("A valid phone number is required"),
  check("message")
    .trim()
    .isLength({ min: 5 })
    .escape()
    .withMessage("A message is required. Atleast 5 characters"),
];

module.exports = (params) => {
  const { _contactService } = params;

  router.get("/", async (req, res, next) => {
    try {
      // If there are any errors return that otherwise false...
      const errors = req.session.contact ? req.session.contact.errors : false;

      // If there are any success message return that otherwise false...
      const message = req.session.contact ? req.session.contact.message : false;

      req.session.contact = {};

      return res.render("layout/index", {
        pageTitle: "Contact Vang",
        template: "contact",
        errors,
        message,
      });
    } catch (err) {
      return next(err);
    }
  });

  router.post("/", validations, async (req, res, next) => {
    try {
      req.session.contact = {};

      // Validate the request (POST)
      const errors = validationResult(req);

      // If there are errors...
      if (!errors.isEmpty()) {
        req.session.contact = {
          errors: errors.array(),
        };
        return res.redirect("/contact");
      } else {
        const { name, email, message, phone } = req.body;

        _contactService.sendContactForm({ name, email, phone, message });

        req.session.contact = {
          message: "Received Form!",
        };

        console.log("Successfull Contact post at", Date.now());

        return res.redirect("/contact");
      }
    } catch (err) {
      return next(err);
    }
  });

  return router;
};
