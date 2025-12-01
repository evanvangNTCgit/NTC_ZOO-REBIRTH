// TODO
// USE THE GEOLOCATER API FOR LOCATIONS.

const path = require('path');
const { createReadStream } = require('fs');
const express = require('express');
const app = express();
const PORT = 3000;

// Giving server access to static zoo files.
app.use(express.static(path.join(__dirname, '../src')));
app.use(express.static(path.join(__dirname, '../src/exports')));
app.use(express.static(path.join(__dirname, '../src/homePage')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../src/homePage/index.html'));
});

app.use(
  express.static(path.join(__dirname, '../zooServer/AnimalHealthMonitoring'))
);

// This allows me to parse JSON
app.use(express.json());
// Tracking visitors.
let visitorCount = 0;
let currentAdmissionProfit = 0;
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
    console.log('user is viewing live visitor count');
    res.send(`Here is the visitor count ${visitorCount}`);
    // throw new Error('test');
  } catch (e) {
    console.error(`Error in viewing live visitor count \n ${e.message}`);
  }
});

app.get('/liveAnimalHealthTracking', (req, res) => {
    try {
    console.log('user is viewing animal live health tracking');
    console.log(req.body);

    res.send('working');
    }
    catch (e) {
        console.error(`Error in viewing live animal health tracking \n ${e.message}`);
    }
})

app.listen(PORT, () => {
  console.log(`Server is listening at http://localhost:${PORT}`);
});

// Testing \/\/\/\/\\/\/\/\\/\/\/\/\\/\/\/\/\/\/\/
// GET route
app.get('/test', (req, res) => {
  // Log the request URL
  console.log('Request URL:', req.url);

  // Log the request method
  console.log('Request Method:', req.method);

  //   // Log the request headers
  //   console.log('Request Headers:', req.headers);

  // Sending a response
  res.send('Hello World!');
});

// Setting up a route for monitoring animal health.
app.get('/animalHealth', (req, res) => {
  console.log('User is monitoring animal health');
  res.sendFile(
    path.join(
      __dirname,
      '../zooServer/AnimalHealthMonitoring/animalHealthMonitor.html'
    )
  );
});
