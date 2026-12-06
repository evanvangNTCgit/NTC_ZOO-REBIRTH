const express = require("express");
const { cleanNote } = require("./exports/cleannote");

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

      const { id, openStatus, healthStatus, action } = req.body;

      // If user is trying to delete an animal:
      if (action === "Delete") {
        try {
          console.log("User trying to delete");
          const result = await _animalService.deleteAnimal({ animalId: id });

          if (result.success) {
            req.session.animals = {
              message: `Successfully deleted!`,
            };
          } else {
            // Admin side code, just print the err log.
            req.session.animals = {
              errors: `${result.message}`,
            };
          }

          return res.redirect(`/animals/admin`);
        } catch (err) {
          return next(err);
        }
      } else if (action == "MaintenanceRecord") {
        // Get the animal admin wishes to update:
        const animal = await _animalService.getAnimal(id);

        if (animal.success) {
          return res.render("layout/index", {
            pageTitle: `Maintenance`,
            template: "animal-maintenance",
            // message: "", This page CAN take a message.
            animal: animal.animal,
          });
        } else {
          return res.render("layout/index", {
            pageTitle: "Animal Not Found",
            template: "animal-not-found",
            message: animal.error,
          });
        }
      }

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
      console.log('add animal endpoint hit!');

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

  router.post("/admin/maintenance-record", async (req, res, next) => {
    try {
      console.error("Maintenance route hit!");
      req.session.animals = {};

      const { animalId, date, note } = req.body;

      // Before adding a maintenance record.
      // Lets run some functions to make sure the note string is valid, professional, and clean.
      try {
        cleanNote(note);

        let selected = new Date(date);
        let now = new Date();

        // Zero out time to only care about the day.
        selected.setHours(0, 0, 0, 0);
        now.setHours(0, 0, 0, 0);
        if (selected > now) {
          throw new Error(
            "Must pick a date today or earlier. Cannot do future maintenance records. Have issues with zoo keepers not following through -Evan",
          );
        }
      } catch (err) {
        const result = await _animalService.getAnimal(animalId);
        const animal = result.animal;
        const errors = { msg: err.message };

        return res.render("layout/index", {
          pageTitle: "Maintenance",
          template: "animal-maintenance",
          animal: animal,
          errors,
        });
      }

      const result = await _animalService.addMaintenanceRecord({
        animalId,
        date,
        note,
      });

      if (result.success) {
        const result = await _animalService.getAnimal(animalId);
        const animal = result.animal;
        return res.render("layout/index", {
          pageTitle: "Maintenance",
          template: "animal-maintenance",
          animal: animal,
          message: `Successfully added to ${animal.name} maintenance record!`,
        });
      } else {
        res.render("layout/index", {
          pageTitle: "Error",
          template: "error",
          message: result.message,
        });
      }
    } catch (err) {
      console.error(err);
      return next(err);
    }
  });

  return router;
};
