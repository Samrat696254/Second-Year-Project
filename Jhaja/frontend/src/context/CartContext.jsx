import { createContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem('cart');
      if (savedCart && savedCart !== 'undefined') {
        return JSON.parse(savedCart);
      }
    } catch (error) {
      console.error('Error parsing cart from localStorage:', error);
      localStorage.removeItem('cart');
    }
    return [];
  });
  const [restaurantId, setRestaurantId] = useState(() => {
    return localStorage.getItem('cartRestaurantId') || null;
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
    if (restaurantId) {
      localStorage.setItem('cartRestaurantId', restaurantId);
    } else {
      localStorage.removeItem('cartRestaurantId');
    }
  }, [cart, restaurantId]);

  const addToCart = (item, rId) => {
    // Ensure rId and restaurantId are strings for consistent comparison
    const currentRestaurantId = restaurantId ? String(restaurantId) : null;
    const resolvedRid = rId ?? item.restaurant_id;
    const newRestaurantId = resolvedRid != null ? String(resolvedRid) : null;

    if (currentRestaurantId && newRestaurantId && currentRestaurantId !== newRestaurantId && cart.length > 0) {
      return { error: 'You can only order from one restaurant at a time. Clear cart to continue.' };
    }
    
    if (newRestaurantId) setRestaurantId(newRestaurantId);
    
    setCart(prev => {
      const itemId = item.menu_item_id || item.id;
      const existing = prev.find(i => (i.menu_item_id || i.id) === itemId);
      
      if (existing) {
        return prev.map(i => (i.menu_item_id || i.id) === itemId ? { ...i, quantity: i.quantity + 1 } : i);
      }
      
      return [...prev, { 
        id: itemId,
        menu_item_id: itemId, 
        name: item.name, 
        price: item.price, 
        quantity: 1, 
        image_url: item.image_url 
      }];
    });
    return { success: true };
  };

  const removeFromCart = (itemId) => {
    setCart(prev => {
      const updated = prev.filter(i => (i.menu_item_id || i.id) !== itemId);
      if (updated.length === 0) setRestaurantId(null);
      return updated;
    });
  };

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) return removeFromCart(itemId);
    setCart(prev => prev.map(i => (i.menu_item_id || i.id) === itemId ? { ...i, quantity } : i));
  };

  const clearCart = () => {
    setCart([]);
    setRestaurantId(null);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <CartContext.Provider value={{ 
      cart, restaurantId, addToCart, removeFromCart, updateQuantity, 
      clearCart, getCartTotal, isCartOpen, setIsCartOpen 
    }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;
