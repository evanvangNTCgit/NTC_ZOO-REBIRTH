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

//   router.post("/", async (req, res, next) => {
//     try {
//       const { name, email, message, phone } = req.body;
//       console.log(name, email, phone, message);

//       return res.redirect("/contact");
//     } catch (err) {
//       return next(err);
//     }
//   });

  return router;
};
