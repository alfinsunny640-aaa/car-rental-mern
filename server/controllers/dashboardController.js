const Rental = require('../models/Rental');
const Car = require('../models/Car');

// @desc    Get recent transactions
// @route   GET /api/dashboard/rentals/recent
// @access  Public (for now, usually Admin protected)
const getRecentTransactions = async (req, res) => {
    try {
        const rentals = await Rental.find()
            .populate('car')
            .sort({ createdAt: -1 })
            .limit(5); // Adjust limit as needed
        res.json(rentals);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get car rental stats for the donut chart
// @route   GET /api/dashboard/rentals/stats
// @access  Public
const getCarRentalStats = async (req, res) => {
    try {
        const totalRentals = await Rental.countDocuments();

        // Aggregate to count rentals by car type
        const stats = await Rental.aggregate([
            {
                $lookup: {
                    from: 'cars',
                    localField: 'car',
                    foreignField: '_id',
                    as: 'carDetails'
                }
            },
            {
                $unwind: '$carDetails'
            },
            {
                $group: {
                    _id: '$carDetails.type',
                    count: { $sum: 1 }
                }
            }
        ]);

        res.json({
            totalRentals,
            breakdown: stats
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get details for a specific rental
// @route   GET /api/dashboard/rentals/:id
// @access  Public
const getRentalDetails = async (req, res) => {
    try {
        const rental = await Rental.findById(req.params.id).populate('car');
        if (!rental) {
            return res.status(404).json({ message: 'Rental not found' });
        }
        res.json(rental);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Seed mock data
// @route   POST /api/dashboard/seed
// @access  Public
const seedData = async (req, res) => {
    try {
        await Rental.deleteMany();
        await Car.deleteMany();

        const createdCars = await Car.insertMany([
            { name: 'Nissan GT - R', type: 'Sport Car', image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=800', pricePerDay: 80.00 },
            { name: 'Koenigsegg', type: 'Sport Car', image: 'https://images.unsplash.com/photo-1607833054174-8d9e60205804?auto=format&fit=crop&q=80&w=800', pricePerDay: 99.00 },
            { name: 'Rolls - Royce', type: 'Sport Car', image: 'https://images.unsplash.com/photo-1631899554316-c7de028c2e6f?auto=format&fit=crop&q=80&w=800', pricePerDay: 96.00 },
            { name: 'CR - V', type: 'SUV', image: 'https://images.unsplash.com/photo-1517026575980-3e1e2dedeab4?auto=format&fit=crop&q=80&w=800', pricePerDay: 80.00 }
        ]);

        const rentals = [
            {
                car: createdCars[0]._id, // Nissan GT-R
                pickUpLocation: 'Kota Semarang',
                pickUpDate: new Date('2022-07-20'),
                pickUpTime: '07:00',
                dropOffLocation: 'Kota Semarang',
                dropOffDate: new Date('2022-07-21'),
                dropOffTime: '01:00',
                totalPrice: 80.00,
                status: 'Completed'
            },
            {
                car: createdCars[1]._id, // Koenigsegg
                pickUpLocation: 'Jakarta',
                pickUpDate: new Date('2022-07-19'),
                pickUpTime: '09:00',
                dropOffLocation: 'Jakarta',
                dropOffDate: new Date('2022-07-20'),
                dropOffTime: '09:00',
                totalPrice: 99.00,
                status: 'Completed'
            },
            {
                car: createdCars[2]._id, // Rolls Royce
                pickUpLocation: 'Bali',
                pickUpDate: new Date('2022-07-18'),
                pickUpTime: '10:00',
                dropOffLocation: 'Bali',
                dropOffDate: new Date('2022-07-19'),
                dropOffTime: '10:00',
                totalPrice: 96.00,
                status: 'Completed'
            },
            {
                car: createdCars[3]._id, // CR-V
                pickUpLocation: 'Bandung',
                pickUpDate: new Date('2022-07-17'),
                pickUpTime: '08:00',
                dropOffLocation: 'Bandung',
                dropOffDate: new Date('2022-07-18'),
                dropOffTime: '08:00',
                totalPrice: 80.00,
                status: 'Completed'
            }
        ];

        await Rental.insertMany(rentals);

        res.json({ message: 'Database seeded successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getRecentTransactions,
    getCarRentalStats,
    getRentalDetails,
    seedData
};
