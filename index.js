const express = require('express');
const path = require('path');
const app = express();

// Set Pug as the view engine
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views')); // Ensure the views directory is correctly set

app.get('/', (req, res) => {
    res.render('index'); // Render the "index" view
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
