const path = require('path');
const rateLimit = require('express-rate-limit');
const express = require('express');
const app = express();
const portNumber = process.env.PORT || 3000;

// TODO
// Found a way to limit client requests.
const limit = rateLimit({
  windowMs: 600000, // 10 minutes in milliseconds.
  max: 1,
  message: 'Too many request',
});

const imageLimit = rateLimit({
  windowMs: 600000, // 10 minutes in milliseconds.
  max: 1,
  message: 'Too many request',
});

app.get('/src/exports/openWeatherAPI.js', limit);
app.get('/src/exports/getImageFromAPI.js', imageLimit);

// Giving server access to static zoo files.
app.use(express.static(path.join(__dirname, '/src')));
app.use(express.static(path.join(__dirname, '/src/exports')));
app.use(express.static(path.join(__dirname, '/src/homePage')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '/src/homePage/index.html'));
});

app.use(
  express.static(path.join(__dirname, '/zooServer/AnimalHealthMonitoring'))
);

// This allows me to parse JSON
app.use(express.json());

// Allows me to work with text files
app.use(express.text());

// Tracking visitors.
let visitorCount = 0;
let currentAdmissionProfit = 0;

// When the client admits a visitor they do a post that gets handled here
// First we increment our visitor count seen on server side.
// Then show a potential profit we made.
app.post('/admitVisitor', (req, res) => {
  try {
    visitorCount += 1;
    currentAdmissionProfit += 19.5;

    const currentD = new Date();
    console.log('A guest was admitted at ' + currentD.toString());
    console.log(req.body);
    console.log(visitorCount);
    console.log(`Current zoo admission profit ${currentAdmissionProfit}`);
  } catch (e) {
    // Uh oh an error lets log this to the console.
    console.error(`Error in admitting a visitor \n ${e.message}`);
    res.sendStatus(500);
  }
});

// A route for seeing live visitor count.
app.get('/liveVisitorCount', (req, res) => {
  try {
    // Shoe that someone is viewing the visitor count.
    console.log('user is viewing live visitor count');

    // Show the client current visitor count.
    res.send(`Here is the visitor count ${visitorCount}`);
    // throw new Error('test');
  } catch (e) {
    console.error(`Error in viewing live visitor count \n ${e.message}`);
  }
});

let animalHealthStatusesText = '';
app.post('/currentAnimalHealthTracking', (req, res) => {
  try {
    console.log('user is viewing animal live health tracking');
    console.log(req.body);
    animalHealthStatusesText = req.body;
  } catch (e) {
    console.error(`Error in sending current animal health \n ${e.message}`);
    res.sendStatus(500);
  }
});

// When the user wishes to see current animal health tracking capture their current list of zoo animals
app.get('/currentAnimalHealthTracking', (req, res) => {
  try {
    console.log('User is viewing current animal health status');

    let splitString = animalHealthStatusesText.split('||');
    // this is an array so we can just add each one to a new string.
    let formattedAnimalHealthView = '';

    splitString.forEach((s) => {
      formattedAnimalHealthView += `${s} \n`;
    });
    res.send(formattedAnimalHealthView);
  } catch (e) {
    console.error(
      `Error in viewing animal current health tracking \n ${e.message}`
    );
  }
});

// Here is a route for me to see on the server that someone edited an animal health status.
// We collect the request body that contains the data of what operation was performed.
app.post('/animalHealthStatusUpdate', (req, res) => {
  try {
    console.log(req.body);
  } catch (e) {
    console.error(`Error in updating animal health status \n ${e.message}`);
    res.sendStatus(500);
  }
});

app.listen(portNumber, () => {
  console.log(`Server is listening at http://localhost:${portNumber}`);
});
