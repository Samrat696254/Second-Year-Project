const db = require('../config/db');

// Menu items exposed as "products" for the existing /api/products contract
exports.getAllProducts = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT id, restaurant_id, name, description, price, category, image_url, created_at
            FROM menu_items
            WHERE IFNULL(is_available, 1) = 1
            ORDER BY restaurant_id, name
        `);
        res.status(200).json({
            success: true,
            data: rows
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.code === 'ER_NO_SUCH_TABLE' ? 'Products/menu data is not available' : 'Server Error'
        });
    }
};

// Get single menu item by id
exports.getProductById = async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT id, restaurant_id, name, description, price, category, image_url, created_at FROM menu_items WHERE id = ?',
            [req.params.id]
        );
        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }
        res.status(200).json({
            success: true,
            data: rows[0]
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};
