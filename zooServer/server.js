// const path = require('path');
// const { createReadStream } = require('fs');
// const express = require('express');
// const app = express();
// const PORT = 3000;

// app.use(express.static(path.join(__dirname, '../src/stylesheets/homeStyles.css')))

// app.get('/', (req, res) => {
//     res.sendFile(path.join(__dirname, '../src/homePage/index.html'))
// });

// app.listen(PORT, () => {
//     console.log(`Server is listening at http://localhost:${PORT}`);
// });

const path = require('path');
const { createReadStream } = require('fs');
const express = require('express');
const app = express();
const PORT = 3000;

// Serve static files from stylesheets + homePage (if needed)
app.use(express.static(path.join(__dirname, '../src')));
app.use(express.static(path.join(__dirname, '../src/exports')));
app.use(express.static(path.join(__dirname, '../src/homePage')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../src/homePage/index.html'));
});

app.listen(PORT, () => {
    console.log(`Server is listening at http://localhost:${PORT}`);
});
