const express = require('express');
const router = express.Router();
const {
    getRecentTransactions,
    getCarRentalStats,
    getRentalDetails,
    seedData
} = require('../controllers/dashboardController');

router.get('/rentals/recent', getRecentTransactions);
router.get('/rentals/stats', getCarRentalStats);
router.get('/rentals/:id', getRentalDetails);
router.post('/seed', seedData);

module.exports = router;
