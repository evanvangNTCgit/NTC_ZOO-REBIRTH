require("dotenv").config();
const express = require("express");

const router = express.Router();

// The password user should enter for access to adding animal.
const pass = process.env.AdminPass;

module.exports = (params) => {
  router.get("/", async (req, res, next) => {
    try {
      // If there are any errors return that otherwise false...
      const errors = req.session.admin ? req.session.admin.errors : false;

      // If there are any success message return that otherwise false...
      const message = req.session.admin ? req.session.admin.message : false;

      return res.render("layout/index", {
        pageTitle: "admin",
        template: "admin-check",
        message,
        errors,
      });
    } catch (err) {
      return next(err);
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
