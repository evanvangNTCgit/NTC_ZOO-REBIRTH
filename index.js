require("dotenv").config();

// For writing to json file.
const fs = require("fs");
const path = require("path");
const rateLimit = require("express-rate-limit");
const express = require("express");
const app = express();
const portNumber = process.env.PORT || 3000;
const createError = require("http-errors");
const bodyParser = require("body-parser");
const cookieSession = require("cookie-session");

// The routes for this backend.
const routes = require("./routes/server");

// For parsing HTML Form Posts...
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "views")));

// For application to use cookies:
app.use(
  cookieSession({
    name: "session",
    keys: ["Ghdur687399s7w", "hhjjdf89s866799"],
  }),
);

// Setting a local site variable to use within different sites.
app.locals.siteName = "Vang NTC Zoo";

// Setting up services;
const AnimalService = require("./services/animalService");
const RegistrationService = require('./services/registrationService');
const ContactService = require('./services/contactService');
const ReviewService = require('./services/reviewService');
const EventService = require("./services/eventService");

const _reviewService = new ReviewService();
const _eventService = new EventService();
const _animalService = new AnimalService();
const _registrationService = new RegistrationService();
const _contactService = new ContactService();

app.use(
  "/",
  routes({
    _animalService,
    _registrationService,
    _contactService,
    _reviewService,
    _eventService,
  }),
);

app.use((req, res, next) => {
  return next(createError(404, "File not found"));
});

app.use((err, req, res, next) => {
  res.locals.message = err.message;
  console.error(err);
  const status = err.status || 500;
  res.locals.status = status;
  res.status(status);
  res.render("error");
});

app.listen(portNumber, () => {
  console.log(`Server is listening at http://localhost:${portNumber}`);
});