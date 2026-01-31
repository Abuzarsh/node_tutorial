const mongoose  = require('mongoose')
const MenuSchema  =  new mongoose.Schema({
    name:{
        type :String,
        required : true,
    },
    price:{
        type :Number,
        required : true,
    },
    taste:{
        type: String,
        enum: ['Sweet', 'Spicy', 'Sour'],
    },
    is_drink:{
        type : Boolean,
        default : false
    },
    ingredients:{
        type : [String],
        required : true,
        default : []
    },
    num_sales:{
        type: Number,
        default: 0,
    }
});
module.exports = mongoose.model('menuitems', MenuSchema); 
