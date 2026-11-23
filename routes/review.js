const express = require("express");
const router = express.Router();

const { cleanNote } = require("./exports/cleannote");

const { check, validationResult } = require("express-validator");

const validations = [
  check("rating")
    .isLength({ min: 1 }) // Comes in string integers '1' - '5'
    .withMessage("A rating is required"),
  check("review")
    .trim()
    .custom(cleanNote)
    .withMessage(
      "Review must have atleast 3 words and proper (bracketing){}[]",
    ),
];

module.exports = (params) => {
  const { _reviewService } = params;

  router.get("/", async (req, res, next) => {
    try {
      // If there are any errors return that otherwise false...
      const errors = req.session.review ? req.session.review.errors : false;

      // If there are any success message return that otherwise false...
      const message = req.session.review ? req.session.review.message : false;

      req.session.review = {};
      return res.render("layout/index", {
        pageTitle: "Review",
        template: "review-page",
        errors,
        message,
      });
    } catch (err) {
      return next(err);
    }
  });

  router.post("/", validations, async (req, res, next) => {
    try {
      req.session.review = {};

      const errors = validationResult(req);
      // errors.array().forEach((err) => console.table(err));
      console.table(req.body);

      if (!errors.isEmpty()) {
        req.session.review = {
          errors: errors.array(),
        };
        return res.redirect("/review");
      }

      const result = await _reviewService.sendReview({
        rating: req.body.rating,
        message: req.body.review,
      });

      if (result.success) {
        return res.render("layout/index", {
          pageTitle: "Review",
          template: "review-page",
          message: "Received your review!",
        });
      } else {
        return res.render("layout/index", {
          pageTitle: "Review",
          template: "review-page",
          errors: [
            {
                msg: result.message,
            }
          ]
        });
      }
    } catch (err) {
      return next(err);
    }
  });
  return router;
};
