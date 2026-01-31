
const express = require('express');
const app = express(); 
// Import your custom database connection file (db.js)
const db = require('./db');
const localPassport = require('./auth');
// Import body-parser to parse incoming JSON requests
const bodyparser = require('body-parser');
const passport = require('passport');
require('dotenv').config();

const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger-output.json');
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
// Use body-parser middleware to automatically parse JSON data from request bodies
app.use(bodyparser.json());  

app.use(passport.initialize());
// const localauth =  passport.authenticate('local' , {session : false});
const PORT = process.env.PORT || 3000
const logreq = (req , res , next)=>{
    console.log(`${req.method}  ${req.url}  at ${new Date().toISOString()}`);
    next();
}

app.use(logreq);
const personRoutes = require('./routes/personRoutes');
app.use('/person',  personRoutes);
const MenuitemsRoutes = require('./routes/MenuitemsRoutes');
app.use('/menuitems', MenuitemsRoutes);
// Define a basic route for the root URL ("/")
// When a GET request is made to "/", respond with "HELLO WORLD"
app.get('/', (req, res) => {
    res.send("HELLO WORLD");
});
// Define another GET route for "/home"
app.get('/home' ,passport.authenticate('local' , {session : false}) ,  (req, res) => {
    res.send("This is home page, welcome!");
});

// Start the Express server and listen on port 3000
app.listen(3000, () => {
    console.log("Server is running on port" ,PORT);
});










