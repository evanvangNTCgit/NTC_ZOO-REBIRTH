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

  return router;
};
