const express = require('express');
const app = express();
const bodyParser = require('body-parser');
// 1. Middleware for parsing application/json payload types
app.use(express.json()); 

// 2. Middleware for parsing application/x-www-form-urlencoded (standard HTML forms)
// 'extended: true' allows parsing nested objects using the 'qs' library
app.use(express.urlencoded({ extended: true })); 


// Apply globally to parse all JSON and form submissions
// app.use(bodyParser.json());
// app.use(bodyParser.urlencoded({ extended: true }));

// 3. Post route handler
app.post('/submit-form', (req, res) => {
    // The data is automatically available as a JS Object here
    console.log(req.body); 
    
    const username = req.body.username;
    res.send(`Thank you for submitting, ${username}!`);
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
