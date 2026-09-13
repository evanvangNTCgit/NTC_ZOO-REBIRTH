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

  router.get("/admin", async (req, res, next) => {
    try {
      const animalList = await _animalService.getAnimals();
      const notice = req.query.notice ? req.query.notice : null;

      return res.render("layout/index", {
        pageTitle: "Animal Admin",
        template: "animal-admin",
        animalList,
        notice,
      });
    } catch (err) {
      return next(err);
    }
  });

  router.post("/admin/update", async (req, res, next) => {
    try {
      const { id, openStatus, healthStatus } = req.body;
      const result = await _animalService.updateAnimalStatus({
        id,
        openStatus,
        healthStatus,
      });

      const notice = result?.message || "Animal status updates are not implemented yet.";
      return res.redirect(`/animals/admin?notice=${encodeURIComponent(notice)}`);
    } catch (err) {
      return next(err);
    }
  });

  router.post("/admin/add", async (req, res, next) => {
    try {
      const { name, species, healthStatus, openStatus } = req.body;
      const result = await _animalService.addAnimal({
        name,
        species,
        healthStatus,
        openStatus,
      });

      const notice = result?.message || "Adding animals is not implemented yet.";
      return res.redirect(`/animals/admin?notice=${encodeURIComponent(notice)}`);
    } catch (err) {
      return next(err);
    }
  });

  return router;
};
