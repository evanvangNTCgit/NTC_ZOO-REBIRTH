const express = require("express");

// Adding in additional routes for user to navigate to.
const animalRoute = require("./animals");
const contactRoute = require("./contact");
const registrationRoute = require("./registration");
const locationRoute = require("./location");
const adminRoute = require("./admin");
const reviewRoute = require("./review");
const userReviewsRoute = require('./userreviews');
const eventsRoute = require("./events");

const router = express.Router();

module.exports = (params) => {
  router.get("/", async (req, res, next) => {
    try {
      return res.render("layout/index", {
        pageTitle: "Welcome",
        template: "home",
      });
    } catch (err) {
      return next(err);
    }
  });

  // here are where the additional routes can be added onto. For following Open/Closed principle.
  // As well as passing the parameters these routes may need like a fetch service.
  router.use("/animals", animalRoute(params));
  router.use("/contact", contactRoute(params));
  router.use("/registration", registrationRoute(params));
  router.use("/location", locationRoute(params));
  router.use("/admin", adminRoute(params));
  router.use("/review", reviewRoute(params));
  router.use('/userReviews', userReviewsRoute(params));
  router.use("/events", eventsRoute(params));

  return router;
};
