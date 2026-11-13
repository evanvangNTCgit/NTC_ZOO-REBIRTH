const express = require("express");

const router = express.Router();

module.exports = (params) => {
  const { _animalService } = params;

  router.get("/", async (req, res, next) => {
    try {
      const animalList = await _animalService.getAnimals();

      return res.render("layout/index", {
        pageTitle: "Animals",
        template: "animals",
        animalList,
      });
    } catch (err) {
      return next(err);
    }
  });

  // localhost/animals/id=
  router.get("/view/:animalId", async (req, res, next) => {
    try {
      const animal = await _animalService.getAnimal(req.params.animalId);
      if (!animal.success) {
        res.render("layout/index", {
          pageTitle: "Animal Not Found",
          template: "animal-not-found",
          message: animal.error,
        });
      } else {
        res.render("layout/index", {
          pageTitle: "Animal Details",
          template: "animal-details",
          animal: animal.animal,
        });
      }
    } catch (err) {
      return next(err);
    }
  });

  router.get("/admin", async (req, res, next) => {
    try {
      // Check if user is an admin before allowing access.
      if (req.session.role !== "admin") {
        req.session.admin = {};
        req.session.admin.errors = [
          { msg: "Must log in to an admin account to add an animal." },
        ];

        const errors = req.session.admin.errors;
        return res.render("layout/index", {
          pageTitle: "admin",
          template: "admin-check",
          errors,
        });
      }

      const animalList = await _animalService.getAnimals();

      const message = req.session.animals ? req.session.animals.message : false;
      const errors = req.session.animals ? req.session.animals.errors : false;

      req.session.animals = {};

      return res.render("layout/index", {
        pageTitle: "Animal Admin",
        template: "animal-admin",
        animalList,
        message,
        errors,
      });
    } catch (err) {
      return next(err);
    }
  });

  router.post("/admin/update", async (req, res, next) => {
    try {
      req.session.animals = {};

      const { id, openStatus, healthStatus } = req.body;
      const result = await _animalService.updateAnimalStatus({
        id,
        openStatus,
        healthStatus,
      });

      if (result.success) {
        req.session.animals = {
          message: `Successfully updated!`,
        };
      } else {
        req.session.animals = {
          errors: `${result.message}`,
        };
      }

      return res.redirect(`/animals/admin`);
    } catch (err) {
      return next(err);
    }
  });

  router.post("/admin/add", async (req, res, next) => {
    try {
      req.session.animals = {};

      const { name, species, healthStatus, openStatus } = req.body;
      const result = await _animalService.addAnimal({
        name,
        species,
        healthStatus,
        openStatus,
      });

      if (result.success === true) {
        req.session.animals = {
          message: "New animal posted!",
        };
        console.log(`New animal posted!`);
      } else {
        req.session.animals = {
          errors: `${result.message}`,
        };
        console.log("Failed POST to animals!");
      }

      return res.redirect(`/animals/admin`);
    } catch (err) {
      return next(err);
    }
  });

  return router;
};
