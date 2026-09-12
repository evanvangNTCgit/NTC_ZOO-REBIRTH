const express = require("express");

const router = express.Router();

module.exports = (params) => {
  router.get("/", async (req, res, next) => {
    try {
      return res.render("layout/index", {
        pageTitle: "Registration",
        template: "registration",
      });
    } catch (err) {
      return next(err);
    }
  });

  router.post("/", async (req, res, next) => {
    try {
      const { name, email, membershipType, startdate } = req.body;
      const { emergencyname, emergencyemail, emergencyphone } = req.body;

      console.log(name, email, membershipType, startdate, emergencyname, emergencyemail, emergencyphone);
      return res.redirect("/registration");
    } catch (err) {
      return next(err);
    }
  });

  return router;
};
