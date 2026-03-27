const express = require('express');
const router = express.Router();
const { getRestaurants, getRestaurantById, createRestaurant, addMenuItem } = require('../controllers/restaurantController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .get(getRestaurants)
  .post(protect, authorize('restaurant', 'admin'), createRestaurant);

router.route('/:id')
  .get(getRestaurantById);

router.route('/:id/menu')
  .post(protect, authorize('restaurant', 'admin'), addMenuItem);

module.exports = router;
