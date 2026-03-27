import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { placeOrder as placeOrderService } from '../../services/orderService';
import CartContext from '../../context/CartContext';
import AuthContext from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { CreditCard, Banknote, ShieldCheck, ArrowLeft, CheckCircle, MapPin, Navigation, Loader2 } from 'lucide-react';

const Checkout = () => {
    const { cart, restaurantId, getCartTotal, clearCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!user) navigate('/login');
        if (cart.length === 0) navigate('/dashboard');
    }, [user, cart, navigate]);

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const orderData = {
                user_id: user.id,
                customer_id: user.id,
                restaurant_id: Number(restaurantId) || 1,
                total_amount: getCartTotal(),
                items: cart.map(item => ({
                    product_id: item.id || item.menu_item_id,
                    quantity: item.quantity || 1,
                    price: item.price
                })),
                orderItems: cart.map(item => ({
                    menu_item_id: item.id || item.menu_item_id,
                    quantity: item.quantity || 1,
                    price: item.price
                }))
            };

            await placeOrderService(orderData);
            clearCart();
            alert('Order placed successfully!');
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to place order');
        } finally {
            setLoading(false);
        }
    };

    if (!user || cart.length === 0) return null;

    return (
        <div className="p-8 max-w-4xl mx-auto space-y-8">
            <header className="flex items-center gap-4">
                <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-xl shadow-sm border border-gray-100"><ArrowLeft /></button>
                <h1 className="text-3xl font-black text-gray-900">Checkout</h1>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Order Summary */}
                <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 space-y-6">
                    <h3 className="font-bold text-gray-900 border-b pb-4">Order Summary</h3>
                    <div className="space-y-4">
                        {cart.map(item => (
                            <div key={item.id || item.menu_item_id} className="flex justify-between items-center text-sm text-gray-600">
                                <span>{item.quantity}x {item.name}</span>
                                <span className="font-bold">रु {item.price * (item.quantity || 1)}</span>
                            </div>
                        ))}
                    </div>
                    <div className="pt-4 border-t flex justify-between items-center text-lg font-black text-gray-900">
                        <span>Total</span>
                        <span className="text-emerald-600">रु {getCartTotal()}</span>
                    </div>
                </div>

                {/* Finalize Order */}
                <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 space-y-6">
                    <h3 className="font-bold text-gray-900 flex items-center gap-2"><CreditCard /> Payment</h3>
                    <p className="text-sm text-gray-500">Currently only Cash on Delivery is available for this MVP.</p>
                    
                    {error && <p className="text-red-500 text-sm font-bold">{error}</p>}

                    <button 
                        onClick={handlePlaceOrder}
                        disabled={loading}
                        className="w-full py-4 bg-emerald-600 text-white font-black rounded-2xl shadow-xl shadow-emerald-600/20 hover:bg-emerald-700 transition disabled:bg-gray-400"
                    >
                        {loading ? 'Processing...' : `Place Order · रु ${getCartTotal()}`}
                    </button>
                    
                    <p className="text-[10px] text-center text-gray-400 font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                        <ShieldCheck size={12} /> Secure Checkout
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
