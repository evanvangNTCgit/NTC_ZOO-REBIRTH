const express = require("express");
const router = express.Router();

module.exports = (params) => {
  const { _reviewService } = params;

  router.get("/", async (req, res, next) => {
    try {
      const reviews = await _reviewService.getReviews();

      res.render("layout/index", {
        pageTitle: "Visitor Reviews",
        template: "user-reviews",
        reviews,
      });
    } catch (err) {
      return next(err);
    }
  });

  return router;
};
