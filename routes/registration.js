const express = require("express");

const router = express.Router();

// Will give check and validation function for user Posts
// Mainly when they post a registration form.
const { check, validationResult } = require("express-validator");

module.exports = (params) => {
  router.get("/", async (req, res, next) => {
    try {
      // If there are any errors return that otherwise false...
      const errors = req.session.contact ? req.session.contact.errors : false;

      // If there are any success message return that otherwise false...
      const message = req.session.contact ? req.session.contact.message : false;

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

  router.post("/", async (req, res, next) => {
    try {
      const { name, email, membershipType, startdate } = req.body;
      const { emergencyname, emergencyemail, emergencyphone } = req.body;

      console.log(
        name,
        email,
        membershipType,
        startdate,
        emergencyname,
        emergencyemail,
        emergencyphone,
      );
      return res.redirect("/registration");
    } catch (err) {
      return next(err);
    }
  });

  return router;
};
