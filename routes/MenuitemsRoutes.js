const mongoose = require('mongoose');
const expess = require('express');
const router = expess.Router();
const Menuitem = require('../models/menuitems');
router.post('/', async (req, res) => {
    try {
        // Extract the JSON data sent in the request body
        const data = req.body;
        // Create a new instance of the 'menu' model with the received data
        const newMenuitems = new Menuitem(data);
        // Save the new menu to the MongoDB database
        const savedmenu = await newMenuitems.save();  
        // Log a confirmation message to the console
        console.log('Data saved successfully');

        // Send back a success response to the client
        res.status(201).send(savedmenu);
    } catch (err){
        // If there’s an error, send back a 500 (Internal Server Error) response
        res.status(500).send({ message: err.message });
    }
});
router.get('/', async (req, res) => {
try {
// Use the Mongoose model to fetch all menus from the database
const menitm = await Menuitem.find();
// Send the list of persons as a JSON response
res.json(menitm);
} catch (error) {
console.error('Error fetching persons:', error);
res.status(500).json({ error: 'Internal server error' });
}
});

module.exports = router;