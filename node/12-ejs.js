const express = require('express');
const app = express();

// Tell Express that we want to use EJS for rendering views
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    // Dynamic data we want to send to the HTML page
    const userData = {
        username: "Alex",
        role: "Admin",
        hobbies: ["Coding", "Gaming", "Cooking"]
    };

    // Render 'index.ejs' and pass the userData object into it
    res.render('index', userData); 
});

app.listen(3000, () => console.log('Server running on port 3000'));
