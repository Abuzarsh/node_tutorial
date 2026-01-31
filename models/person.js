const mongoose = require('mongoose');
const personSchema = new mongoose.Schema({
  name: {
    type: String, 
    required: true,
  },
  age: {
    type: Number,
  },
  work:{
    type: String,
    enum: ['employed', 'unemployed', 'student'],
    required: true,
  },
  mobile:{
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true, 
  },
  address: {
    type: String,
  },
  salary: {
    type: Number,
  },
  username :{
    type : String ,
    required: true
  },
  password :{
    type : String ,
    required: true
  }
});
module.exports = mongoose.model('Person', personSchema); 