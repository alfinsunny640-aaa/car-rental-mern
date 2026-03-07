const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
    name: { type: String, required: true },
    type: { type: String, required: true }, // Sport Car, SUV, Coupe, MPV, Sedan, Hatchback
    image: { type: String, required: true },
    pricePerDay: { type: Number, required: true }
}, { timestamps: true });

const Car = mongoose.model('Car', carSchema);
module.exports = Car;
