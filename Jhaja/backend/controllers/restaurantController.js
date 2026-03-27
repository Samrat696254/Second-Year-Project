const RestaurantService = require('../services/restaurantService');

// @desc    Get all restaurants
// @route   GET /api/restaurants
// @access  Public
const getRestaurants = async (req, res, next) => {
  try {
    const restaurants = await RestaurantService.getAllRestaurants();
    res.json(restaurants);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single restaurant with menu items
// @route   GET /api/restaurants/:id
// @access  Public
const getRestaurantById = async (req, res, next) => {
  try {
    const restaurant = await RestaurantService.getRestaurantById(req.params.id);
    res.json(restaurant);
  } catch (error) {
    if (error.message === 'Restaurant not found') res.status(404);
    next(error);
  }
};

// @desc    Create a new restaurant
// @route   POST /api/restaurants
// @access  Private (Restaurant Owner or Admin)
const createRestaurant = async (req, res, next) => {
  try {
    const newRestaurant = await RestaurantService.createRestaurant({
      owner_id: req.user.id,
      ...req.body
    });
    res.status(201).json(newRestaurant);
  } catch (error) {
    next(error);
  }
};

// @desc    Add menu item to restaurant
// @route   POST /api/restaurants/:id/menu
// @access  Private (Restaurant Owner)
const addMenuItem = async (req, res, next) => {
  try {
    const newMenuItem = await RestaurantService.addMenuItem(req.params.id, req.user, req.body);
    res.status(201).json(newMenuItem);
  } catch (error) {
    if (error.message === 'Restaurant not found') res.status(404);
    if (error.status) res.status(error.status);
    next(error);
  }
};

module.exports = { getRestaurants, getRestaurantById, createRestaurant, addMenuItem };
