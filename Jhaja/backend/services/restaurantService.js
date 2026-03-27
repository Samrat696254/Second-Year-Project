const pool = require('../config/db');

class RestaurantService {
  static async getAllRestaurants() {
    const [restaurants] = await pool.query('SELECT * FROM restaurants');
    return restaurants;
  }

  static async getRestaurantById(id) {
    const [restaurants] = await pool.query('SELECT * FROM restaurants WHERE id = ?', [id]);
    if (restaurants.length === 0) throw new Error('Restaurant not found');
    
    const [menuItems] = await pool.query('SELECT * FROM menu_items WHERE restaurant_id = ?', [id]);
    
    const restaurant = restaurants[0];
    restaurant.menu = menuItems;
    
    return restaurant;
  }

  static async createRestaurant({ owner_id, name, description, address, image_url }) {
    const [result] = await pool.query(
      'INSERT INTO restaurants (owner_id, name, description, address, image_url) VALUES (?, ?, ?, ?, ?)',
      [owner_id, name, description, address, image_url]
    );
    return { id: result.insertId, owner_id, name, description, address, image_url };
  }

  static async addMenuItem(restaurantId, user, { name, description, price, category, image_url }) {
    // Check ownership
    const [restaurants] = await pool.query('SELECT owner_id FROM restaurants WHERE id = ?', [restaurantId]);
    if (restaurants.length === 0) throw new Error('Restaurant not found');
    if (restaurants[0].owner_id !== user.id && user.role !== 'admin') {
      const error = new Error('Not authorized to add menu items to this restaurant');
      error.status = 403;
      throw error;
    }

    const [result] = await pool.query(
      'INSERT INTO menu_items (restaurant_id, name, description, price, category, image_url) VALUES (?, ?, ?, ?, ?, ?)',
      [restaurantId, name, description, price, category, image_url]
    );

    return { id: result.insertId, restaurant_id: restaurantId, name, description, price, category, image_url };
  }
}

module.exports = RestaurantService;
