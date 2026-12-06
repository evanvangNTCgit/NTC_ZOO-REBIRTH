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

// console.log(`API key: ${process.env.PexelImageAPI}`);
// TODO
// Found a way to limit client requests.
// const weatherLimit = rateLimit({
//   windowMs: 60000, // 1 minutes in milliseconds.
//   max: 1,
//   message: "Too many request",
// });

// // For free tier Pexels limits it to 100 a minute.
// const imageLimit = rateLimit({
//   windowMs: 60000, // 1 minute in milliseconds.
//   max: 50,
//   message: "Too many request",
// });
// // Giving server access to static zoo files.
// app.use(express.static(path.join(__dirname, "/src")));
// app.use(express.static(path.join(__dirname, "/src/exports")));
// app.use(express.static(path.join(__dirname, "/src/homePage")));

// app.get("/", (req, res) => {
//   res.sendFile(path.join(__dirname, "/src/homePage/index.html"));
// });

// app.use(
//   express.static(path.join(__dirname, "/zooServer/AnimalHealthMonitoring")),
// );

// // A route for fetching image from pexels API:
// app.get("/api/image", imageLimit, async (req, res) => {
//   const { query } = req.query; // Get the query of the image desired.

//   // If no query return a 400 not found.
//   if (!query) {
//     return res.status(400);
//   }

//   try {
//     const pexelsApiKey = process.env.PexelImageAPI;
//     const imageUrl = `https://api.pexels.com/v1/search?query=${query}`;

//     const response = await fetch(imageUrl, {
//       method: "GET",
//       headers: {
//         Authorization: pexelsApiKey,
//       },
//     });

//     if (!response.ok) {
//       throw new Error(`API error: ${response.status}`);
//     }

//     const data = await response.json();
//     if (data) {
//       console.log("Returned an image.");
//       res.json(data);
//     }
//   } catch (e) {
//     console.error("Failed to fetch a Pexels API image", e);
//     res.send(500).json({ error: "Failed to fetch Pexels Image." });
//   }
// });

// app.get("/api/weather", weatherLimit, async (req, res) => {
//   const OpenWeatherAPI_Key = process.env.OpenWeatherAPI;
//   const APIUrl = `https://api.openweathermap.org/data/2.5/weather?lat=44.9591&lon=-89.6301&appid=${OpenWeatherAPI_Key}&units=imperial`;

//   try {
//     const response = await fetch(APIUrl);

//     if (!response.ok) {
//       const errorBody = await response.text();
//       console.error(
//         `OpenWeatherAPI Error: ${response.status} ${response.statusText}`,
//       );
//       return res.status(response.status).json({
//         error: "External API error",
//         status: response.status,
//       });
//     }

//     const data = await response.json();
//     console.log("Returned Weather information");

//     // Send the successful data
//     res.json(data);
//   } catch (error) {
//     // Catch network errors (DNS failure, timeout, etc.)
//     console.error("Network error fetching weather:", error.message);
//     res.status(503).json({ error: "Unable to connect to weather service" });
//   }
// });

// // This allows me to parse JSON
// app.use(express.json());

// // Allows me to work with text files
// app.use(express.text());

// // Tracking visitors.
// let visitorCount = 0;
// let currentAdmissionProfit = 0;

// // When the client admits a visitor they do a post that gets handled here
// // First we increment our visitor count seen on server side.
// // Then show a potential profit we made.
// app.post("/admitVisitor", (req, res) => {
//   try {
//     visitorCount += 1;
//     currentAdmissionProfit += 19.5;

//     const currentD = new Date();
//     console.log("A guest was admitted at " + currentD.toString());
//     console.log(req.body);
//     console.log(visitorCount);
//     console.log(`Current zoo admission profit ${currentAdmissionProfit}`);
//   } catch (e) {
//     // Uh oh an error lets log this to the console.
//     console.error(`Error in admitting a visitor \n ${e.message}`);
//     res.sendStatus(500);
//   }
// });

// // A route for seeing live visitor count.
// app.get("/liveVisitorCount", (req, res) => {
//   try {
//     // Shoe that someone is viewing the visitor count.
//     console.log("user is viewing live visitor count");

//     // Show the client current visitor count.
//     res.send(`Here is the visitor count ${visitorCount}`);
//     // throw new Error('test');
//   } catch (e) {
//     console.error(`Error in viewing live visitor count \n ${e.message}`);
//   }
// });

// app.post("/currentAnimalHealthTracking", (req, res) => {
//   try {
//     let animalHealthStatusesText = "";
//     console.log("user is viewing animal live health tracking");
//     console.log(req.body);
//     animalHealthStatusesText = req.body;
//   } catch (e) {
//     console.error(`Error in sending current animal health \n ${e.message}`);
//     res.sendStatus(500);
//   }
// });

// // When the user wishes to see current animal health tracking capture their current list of zoo animals
// app.get("/currentAnimalHealthTracking", (req, res) => {
//   try {
//     console.log("User is viewing current animal health status");

//     let splitString = animalHealthStatusesText.split("||");
//     // this is an array so we can just add each one to a new string.
//     let formattedAnimalHealthView = "";

//     splitString.forEach((s) => {
//       formattedAnimalHealthView += `${s} \n`;
//     });
//     res.send(formattedAnimalHealthView);
//   } catch (e) {
//     console.error(
//       `Error in viewing animal current health tracking \n ${e.message}`,
//     );
//   }
// });

// // Here is a route for me to see on the server that someone edited an animal health status.
// // We collect the request body that contains the data of what operation was performed.
// app.post("/animalHealthStatusUpdate", (req, res) => {
//   try {
//     console.log(req.body);
//   } catch (e) {
//     console.error(`Error in updating animal health status \n ${e.message}`);
//     res.sendStatus(500);
//   }
// });

// /**
//  * Reads the animal.JSON file
//  * And sends it back to the client.
//  */
// app.get("/animals", (req, res) => {
//   try {
//     console.log("User is getting animal list.");

//     const filePath = path.join(__dirname, "animals.json");

//     const rawData = fs.readFileSync(filePath, "utf8");

//     res.send(rawData);
//   } catch (err) {
//     console.error(`Failed to send animal JSON data ${err}`);
//   }
// });

// /**
//  * Posts the new/updated animal data to the animals.json file.
//  */
// app.post("/animals", (req, res) => {
//   const filePath = path.join(__dirname, "animals.json");
//   const data = JSON.parse(req.body);

//   try {
//     const stringified = JSON.stringify(data, null, 4);

//     fs.writeFileSync(filePath, stringified, "utf8");

//     console.log("successfull post");

//     res.send(200);
//   } catch (err) {
//     console.error(`Error writing to file: ${err}`);
//   }
// });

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