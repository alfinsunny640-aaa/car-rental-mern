const Car = require('../models/Car');

// @desc    Get all cars
// @route   GET /api/cars
// @access  Public
const getCars = async (req, res, next) => {
    try {
        const cars = await Car.find({});
        res.json(cars);
    } catch (error) {
        next(error);
    }
};

// @desc    Get car by ID
// @route   GET /api/cars/:id
// @access  Public
const getCarById = async (req, res, next) => {
    try {
        const car = await Car.findById(req.params.id);
        if (car) {
            res.json(car);
        } else {
            res.status(404);
            throw new Error('Car not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Create a car
// @route   POST /api/cars
// @access  Private/Admin
const createCar = async (req, res, next) => {
    try {
        const { name, type, image, pricePerDay } = req.body;

        const car = new Car({
            name,
            type,
            image,
            pricePerDay,
        });

        const createdCar = await car.save();
        res.status(201).json(createdCar);
    } catch (error) {
        next(error);
    }
};

// @desc    Update a car
// @route   PUT /api/cars/:id
// @access  Private/Admin
const updateCar = async (req, res, next) => {
    try {
        const { name, type, image, pricePerDay } = req.body;

        const car = await Car.findById(req.params.id);

        if (car) {
            car.name = name || car.name;
            car.type = type || car.type;
            car.image = image || car.image;
            car.pricePerDay = pricePerDay || car.pricePerDay;

            const updatedCar = await car.save();
            res.json(updatedCar);
        } else {
            res.status(404);
            throw new Error('Car not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Delete a car
// @route   DELETE /api/cars/:id
// @access  Private/Admin
const deleteCar = async (req, res, next) => {
    try {
        const car = await Car.findById(req.params.id);

        if (car) {
            await car.deleteOne();
            res.json({ message: 'Car removed' });
        } else {
            res.status(404);
            throw new Error('Car not found');
        }
    } catch (error) {
        next(error);
    }
};

module.exports = { getCars, getCarById, createCar, updateCar, deleteCar };
