const mongoose = require('mongoose');

const rentalSchema = new mongoose.Schema({
    car: { type: mongoose.Schema.Types.ObjectId, ref: 'Car', required: true },
    pickUpLocation: { type: String, required: true },
    pickUpDate: { type: Date, required: true },
    pickUpTime: { type: String, required: true },
    dropOffLocation: { type: String, required: true },
    dropOffDate: { type: Date, required: true },
    dropOffTime: { type: String, required: true },
    totalPrice: { type: Number, required: true },
    status: { type: String, default: 'Completed' }, // Completed, Active, etc.
}, { timestamps: true });

const Rental = mongoose.model('Rental', rentalSchema);
module.exports = Rental;
