const mongoose = require('mongoose');

const menuSchema = new mongoose.Schema({
    name: String,
    description: String,
    price: Number,
    category: String,
    prepTime: Number,
    availability: {type: Boolean, default:true},
    featured: {type: Boolean, default:false},
    image: String 
});


module.exports = mongoose.model('Menu', menuSchema);
