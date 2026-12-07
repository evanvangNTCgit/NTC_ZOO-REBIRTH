require("dotenv").config();
const express = require("express");

const router = express.Router();

// The password user should enter for access to adding animal.
const pass = process.env.AdminPass;

module.exports = () => {
  router.get("/", async (req, res, next) => {
    try {
      if (req.session.role === "admin") {
        return res.render("layout/index", {
          pageTitle: "Admin Dashboard",
          template: "admin-dashboard",
        });
      }

      const errors = req.session.admin ? req.session.admin.errors : false;
      const message = req.session.admin ? req.session.admin.message : false;
      req.session.admin = {};

      return res.render("layout/index", {
        pageTitle: "Admin Login",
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

      if (pass && password === pass) {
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
      const success = req.session.role === "admin" ? "Successful" : "Unsuccessful";
      console.log(`Attempt to log in at ${Date.now()}. Attempt was ${success}`);
    }
  });
  return router;
};
