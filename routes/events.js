const express = require("express");
const router = express.Router();
const requireAdmin = require("./exports/requireAdmin");

module.exports = (params) => {
  const { _eventService } = params;

  router.get("/", async (req, res, next) => {
    try {
      // Events is an array of events...
      const events = await _eventService.getEvents();

      // Only show events from today and beyond.
      for (let i = events.length - 1; i >= 0; i--) {
        if (new Date(events[i].date) < new Date()) {
          console.log(`Not showing the following event: ${events[i].title}\nIts date: ${events[i].date}`);
          events.splice(i, 1);
        }
      }

      return res.render("layout/index", {
        pageTitle: "Events",
        template: "events",
        events,
      });
    } catch (err) {
      return next(err);
    }
  });

  router.get("/admin", requireAdmin, async (req, res, next) => {
    try {
      const events = await _eventService.getEvents();

      const feedback = req.session.eventAdmin || {};
      req.session.eventAdmin = {};

      return res.render("layout/index", {
        pageTitle: "Manage Events",
        template: "event-admin",
        events,
        message: feedback.message,
        errors: feedback.errors,
      });
    } catch (err) {
      return next(err);
    }
  });

  router.post("/admin/add", requireAdmin, async (req, res, next) => {
    try {
      const { title, description, date, time, location } = req.body;
      if (!title?.trim() || !description?.trim() || !date) {
        req.session.eventAdmin = {
          errors: [{ msg: "Title, description, and date are required." }],
        };
        return res.redirect("/events/admin");
      }

      // Source - https://stackoverflow.com/a/33078673
      // Posted by Beroza Paul, modified by community. See post 'Timeline' for change history
      // Retrieved 2026-12-06, License - CC BY-SA 4.0
      // Get the next monday from today...
      const d = new Date();
      const dayOfWeek = d.getDay(); // 0=Sun, 1=Mon, ..., 6=Sat

      if (dayOfWeek === 6 || dayOfWeek === 0) {
        // So if on posted on sunday, get the monday after next
        // Today is weekend — skip to Monday of next week
        d.setDate(d.getDate() + ((((7 - d.getDay()) % 7) + 1) % 7) + 7);
      } else {
        // Normal case — next Monday
        d.setDate(d.getDate() + ((((7 - d.getDay()) % 7) + 1) % 7));
      }

      if (new Date(date) < d) {
        req.session.eventAdmin = {
          errors: [
            {
              msg: "Events can only be made the monday in advance. If you are submitting on a weekend please go the the monday after.",
            },
          ],
        };
        return res.redirect("/events/admin");
      }

      const result = await _eventService.makeEvent({
        title: title.trim(),
        description: description.trim(),
        date,
        time: time?.trim() || "",
        location: location?.trim() || "",
      });
      req.session.eventAdmin = result.success
        ? { message: result.message }
        : { errors: [{ msg: result.message }] };
      return res.redirect("/events/admin");
    } catch (err) {
      return next(err);
    }
  });

  router.post("/admin/delete", requireAdmin, async (req, res, next) => {
    try {
      const result = await _eventService.deleteEvent({
        eventId: req.body.eventId,
      });
      req.session.eventAdmin = result.success
        ? { message: result.message }
        : { errors: [{ msg: result.message }] };
      return res.redirect("/events/admin");
    } catch (err) {
      return next(err);
    }
  });

  return router;
};
