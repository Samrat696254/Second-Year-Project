const pool = require('../config/db');

class OrderService {
  static async placeOrder({ customer_id, restaurant_id, orderItems, payment_method }) {
    if (!orderItems || orderItems.length === 0) {
      throw new Error('No order items');
    }

    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();

      let totalAmount = 0;
      const finalItems = [];

      for (const item of orderItems) {
        // Try to find item by ID first, then by name (since the frontend currently sends names as IDs)
        const [itemsById] = await connection.query('SELECT id, price FROM menu_items WHERE id = ?', [item.menu_item_id]);
        
        let menuItem;
        if (itemsById.length > 0) {
          menuItem = itemsById[0];
        } else {
          // Try looking up by name
          const [itemsByName] = await connection.query('SELECT id, price FROM menu_items WHERE name = ?', [item.name || item.menu_item_id]);
          if (itemsByName.length > 0) {
            menuItem = itemsByName[0];
          }
        }

        if (!menuItem) {
          const [allSubItems] = await connection.query('SELECT name FROM menu_items');
          const availableNames = allSubItems.map(i => i.name).join(', ');
          console.error(`Item not found: ${item.name || item.menu_item_id}. Available: ${availableNames}`);
          throw new Error(`Menu item "${item.name || item.menu_item_id}" not found in our records. We have: ${availableNames}`);
        }
        
        const price = menuItem.price;
        totalAmount += price * item.quantity;
        finalItems.push({ ...item, menu_item_id: menuItem.id, price });
      }

      const [orderResult] = await connection.query(
        'INSERT INTO orders (customer_id, restaurant_id, total_amount, payment_method) VALUES (?, ?, ?, ?)',
        [customer_id, restaurant_id, totalAmount, payment_method || 'cod']
      );

      const orderId = orderResult.insertId;

      for (const item of finalItems) {
        await connection.query(
          'INSERT INTO order_items (order_id, menu_item_id, quantity, price) VALUES (?, ?, ?, ?)',
          [orderId, item.menu_item_id, item.quantity, item.price]
        );
      }

      await connection.commit();
      return { id: orderId, totalAmount, status: 'pending' };
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  static async getOrders(user) {
    console.log('[OrderService.getOrders] Handling user:', user);
    const userId = Number(user.id);
    console.log(`[OrderService.getOrders] Handling user role: ${user.role}, ID: ${userId} (from original: ${user.id})`);
    
    let query, params;
    
    if (user.role === 'customer') {
      query = 'SELECT * FROM orders WHERE customer_id = ? ORDER BY created_at DESC';
      params = [userId];
    } else if (user.role === 'restaurant') {
      const [restaurants] = await pool.query('SELECT id FROM restaurants WHERE owner_id = ?', [userId]);
      if (restaurants.length === 0) return [];
      const restaurantIds = restaurants.map(r => r.id);
      
      query = 'SELECT * FROM orders WHERE restaurant_id IN (?) ORDER BY created_at DESC';
      params = [restaurantIds];
    } else if (user.role === 'admin') {
      query = 'SELECT * FROM orders ORDER BY created_at DESC';
      params = [];
    } else if (user.role === 'delivery') {
      query = 'SELECT * FROM orders WHERE status = "preparing" OR status = "out_for_delivery" ORDER BY created_at DESC';
      params = [];
    } else {
      return [];
    }

    try {
      console.log(`[OrderService] Executing query: ${query} with params:`, params);
      const [orders] = await pool.query(query, params);
      console.log(`[OrderService] Found ${orders.length} orders`);
      return orders;
    } catch (dbError) {
      console.error('[OrderService] DATABASE QUERY ERROR:', dbError);
      throw dbError;
    }
  }

  static async updateOrderStatus(orderId, status) {
    const validStatuses = ['pending', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      const error = new Error('Invalid status');
      error.status = 400;
      throw error;
    }

    await pool.query('UPDATE orders SET status = ? WHERE id = ?', [status, orderId]);
    return { message: 'Order status updated', id: orderId, status };
  }
}

module.exports = OrderService;
