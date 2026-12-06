const express = require("express");
const router = express.Router();

module.exports = (params) => {
  const { _eventService } = params;

  router.get("/", async (req, res, next) => {
    try {
      const events = await _eventService.getEvents();

      return res.render("layout/index", {
        pageTitle: "Events",
        template: "events",
        events,
      });
    } catch (err) {
      return next(err);
    }
  });

  return router;
};