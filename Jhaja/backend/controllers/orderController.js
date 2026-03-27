const db = require('../config/db');
const OrderService = require('../services/orderService');

// Create a new order (schema: orders.customer_id, order_items.menu_item_id)
exports.createOrder = async (req, res) => {
    const customer_id = req.body.customer_id ?? req.body.user_id;
    const restaurant_id = req.body.restaurant_id;
    const rawItems = req.body.orderItems || req.body.items;
    const orderItems = Array.isArray(rawItems)
        ? rawItems.map((item) => ({
              menu_item_id: item.menu_item_id ?? item.product_id,
              quantity: item.quantity ?? 1,
              price: item.price,
              name: item.name,
          }))
        : [];

    if (customer_id == null || restaurant_id == null || orderItems.length === 0) {
        return res.status(400).json({
            success: false,
            message: 'Please provide customer_id (or user_id), restaurant_id, and orderItems (or items)',
        });
    }

    try {
        const result = await OrderService.placeOrder({
            customer_id: Number(customer_id),
            restaurant_id: Number(restaurant_id),
            orderItems,
            payment_method: req.body.payment_method,
        });
        res.status(201).json({
            success: true,
            data: result,
        });
    } catch (error) {
        console.error(error);
        const isClient =
            error.message &&
            (error.message.includes('not found') || error.message.includes('No order items'));
        res.status(isClient ? 400 : 500).json({
            success: false,
            message: isClient ? error.message : 'Server Error',
        });
    }
};

// Get all orders (Admin)
exports.getAllOrders = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT 
                o.id, 
                o.customer_id AS user_id,
                u.name as customer_name,
                o.total_amount, 
                o.status, 
                o.created_at
            FROM orders o
            JOIN users u ON o.customer_id = u.id
            ORDER BY o.created_at DESC
        `);
        res.status(200).json({
            success: true,
            data: rows
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

// Get orders for a specific user
exports.getOrdersByUserId = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT 
                o.id, 
                o.total_amount, 
                o.status, 
                o.created_at
            FROM orders o
            WHERE o.customer_id = ?
            ORDER BY o.created_at DESC
        `, [req.params.id]);
        res.status(200).json({
            success: true,
            data: rows
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

// Update order status (Admin). DB ENUM: pending, preparing, out_for_delivery, delivered, cancelled
exports.updateOrderStatus = async (req, res) => {
    let { status } = req.body;
    if (!status) {
        return res.status(400).json({
            success: false,
            message: 'Please provide status'
        });
    }

    if (status === 'accepted') status = 'preparing';
    if (status === 'rejected') status = 'cancelled';

    try {
        await OrderService.updateOrderStatus(req.params.id, status);
        res.status(200).json({
            success: true,
            message: `Order status updated to ${status}`
        });
    } catch (error) {
        console.error(error);
        if (error.status === 400) {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};
