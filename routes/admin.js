require("dotenv").config();
const express = require("express");

const router = express.Router();

// The password user should enter for access to adding animal.
const pass = process.env.AdminPass;

module.exports = (params) => {
  router.get("/", async (req, res, next) => {
    // Animal service needed for redire
    const { _animalService } = params;

    try {
      // If there are any errors return that otherwise false...
      const errors = req.session.admin ? req.session.admin.errors : false;

      // If there are any success message return that otherwise false...
      const message = req.session.admin ? req.session.admin.message : false;

      if (req.session.role === "admin") {
        console.log("User is an admin");
        const animalList = await _animalService.getAnimals();
        return res.render("layout/index", {
          pageTitle: "Animal Admin",
          template: "animal-admin",
          animalList,
          // message, Do not pass in the message from admin stuff.
          // errors,
        });
      } else {
        console.log("User is not an admin");

        return res.render("layout/index", {
          pageTitle: "admin",
          template: "admin-check",
          message,
          errors,
        });
      }
    } catch (err) {
      return next(err);
    } finally {
      console.log("User on add animal form at: ", Date.now());
    }
  });

  router.post("/", async (req, res, next) => {
    try {
      req.session.role = "";

      const { password } = req.body;

      if (password === pass) {
        req.session.role = "admin";

        req.session.admin = {
          message: "Success! Welcome admin!",
        };
      } else {
        req.session.admin = {
          errors: [{ msg: "Password incorrect." }],
        };
      }
      return res.redirect("/admin");
    } catch (err) {
      return next(err);
    } finally {
      let success = req.session.role === "admin" ? "Successful" : "Unsuccesful";
      console.log(`Attempt to log in at ${Date.now()}. Attempt was ${success}`);
    }
  });
  return router;
};
