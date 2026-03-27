USE online_food_ordering;

-- Seed Users
INSERT IGNORE INTO users (name, email, password, role) VALUES 
('Admin User', 'admin@example.com', '$2a$10$wE9mH83yI7HItv3C2XwBDOqZ9LOhJjMhW8.VwWHTR2R/B/Zt0R4b6', 'admin'), -- pwd: password123
('Demo Restaurant Owner', 'owner@example.com', '$2a$10$wE9mH83yI7HItv3C2XwBDOqZ9LOhJjMhW8.VwWHTR2R/B/Zt0R4b6', 'restaurant'),
('John Doe', 'john@example.com', '$2a$10$wE9mH83yI7HItv3C2XwBDOqZ9LOhJjMhW8.VwWHTR2R/B/Zt0R4b6', 'customer');

-- Seed Restaurants
INSERT IGNORE INTO restaurants (owner_id, name, description, address, image_url) VALUES 
(2, 'Spice Garden', 'Authentic Indian and Nepali cuisine.', '123 Thamel, Kathmandu', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800'),
(2, 'Kathmandu Momo Center', 'The best momos in town.', '456 Durbar Marg, Kathmandu', 'https://images.unsplash.com/photo-1626776104845-6679b009c951?auto=format&fit=crop&q=80&w=800');

-- Seed Menu Items
INSERT IGNORE INTO menu_items (restaurant_id, name, description, price, category, image_url, is_available) VALUES 
(1, 'Veg Steamed Momo', 'Delicious steamed momos with vegetable filling.', 180.00, 'Momo', 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=600&q=80', TRUE),
(1, 'Buff Steamed Momo', 'Classic steamed momos with buff filling.', 220.00, 'Momo', 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=600&q=80', TRUE),
(1, 'Veg Fried Momo', 'Crispy fried momos with vegetable filling.', 200.00, 'Momo', 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=600&q=80', TRUE),
(1, 'Chicken Fried Momo', 'Crispy fried momos with chicken filling.', 260.00, 'Momo', 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=600&q=80', TRUE),
(1, 'Veg Dal Bhat', 'The traditional Nepali meal.', 250.00, 'Dal Bhat', 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80', TRUE),
(1, 'Chicken Dal Bhat', 'Traditional Nepali meal with chicken.', 350.00, 'Dal Bhat', 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80', TRUE),
(2, 'Chicken Tikka Masala', 'Spicy and creamy chicken curry.', 450.00, 'Curry', 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=800', TRUE),
(2, 'Garlic Naan', 'Freshly baked garlic bread.', 80.00, 'Bread', 'https://images.unsplash.com/photo-1542316694-df741517fdeb?auto=format&fit=crop&q=80&w=800', TRUE);
