// This file defines routes for handling CRUD operations on 'person' entities.
const express = require('express');
const router  = express.Router();
const person = require('../models/person');

router.post('/', async (req, res) => {
    try {
        // Extract the JSON data sent in the request body
        const data = req.body;
        // Create a new instance of the 'person' model with the received data
        const newperson = new person(data);
        // Save the new person to the MongoDB database
        const savedPerson = await newperson.save();
        // Log a confirmation message to the console
        console.log('Data saved successfully');
        // Send back a success response to the client
        res.status(201).send(savedPerson);
    } catch (err){
        // If there’s an error, send back a 500 (Internal Server Error) response
        res.status(500).send({ message: err.message });
    }
});

router.get('/', async (req, res) => {
      
try {
// Use the Mongoose model to fetch all persons from the database
const persons = await person.find();
// Send the list of persons as a JSON response
res.json(persons);
} catch (error){
console.error('Error fetching persons:', error);
res.status(500).json({ error: 'Internal server error' });
}
});

router.put('/:id' , async(req , res)=>{
    try{
        const personId  =  req.params.id;
        const updateData = req.body;/////

        const updatedPerson = await person.findByIdAndUpdate(personId , updateData , {new : true , runValidators: true,});
        if(!updatedPerson){
            return res.status(404).send({message : 'Person not found'});
        } 
        res.json(updatedPerson);
    }
    catch(err){
        res.status(500).send({message : err.message});
        console.log(err);
    }   
});
router.delete('/:id' , async(req , res)=>{ 
    try{
        const personId  =  req.params.id;   
        const deletedPerson = await person.findByIdAndDelete(personId);
        if(!deletedPerson){
            return res.status(404).send({message : 'Person not found'});
        }
        res.json({message : 'Person deleted successfully'});
    }
    catch(err){     
        res.status(500).send({message : err.message});
        console.log(err);
    }   
}); 

module.exports = router;




