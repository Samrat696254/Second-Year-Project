import { useState, useEffect, useContext } from 'react';
import { getProducts } from '../../services/productService';
import { placeOrder, getUserOrders } from '../../services/orderService';
import AuthContext from '../../context/AuthContext';
import CartContext from '../../context/CartContext';
import { motion } from 'framer-motion';
import { ShoppingBag, Package, Clock, CheckCircle } from 'lucide-react';

const CustomerDashboard = () => {
    const { user } = useContext(AuthContext);
    const { addToCart } = useContext(CartContext);
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [productsData, ordersData] = await Promise.all([
                    getProducts(),
                    getUserOrders(user.id)
                ]);
                setProducts(productsData);
                setOrders(ordersData);
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
            } finally {
                setLoading(false);
            }
        };

        if (user) fetchDashboardData();
    }, [user]);

    if (loading) return <div className="p-8 text-center">Loading...</div>;

    return (
        <div className="p-8 space-y-12">
            <header>
                <h1 className="text-3xl font-black text-gray-900">Welcome, {user.name}!</h1>
                <p className="text-gray-500">Pick your favorite meal and place an order.</p>
            </header>

            {/* Product List */}
            <section className="space-y-6">
                <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2">
                    <ShoppingBag className="text-emerald-600" /> Available Products
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products && products.length > 0 ? products.map((product) => (
                        <motion.div 
                            key={product.id}
                            whileHover={{ y: -5 }}
                            className="bg-white rounded-3xl p-4 shadow-lg border border-gray-100 space-y-4"
                        >
                            <img src={product.image_url} alt={product.name} className="w-full h-40 object-cover rounded-2xl" />
                            <div className="flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold text-gray-900">{product.name}</h3>
                                    <p className="text-emerald-600 font-bold">रु {product.price}</p>
                                </div>
                                <button 
                                    onClick={() => addToCart(product)}
                                    className="px-4 py-2 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition"
                                >
                                    Add
                                </button>
                            </div>
                        </motion.div>
                    )) : <p className="text-gray-500 italic">No products available.</p>}
                </div>
            </section>

            {/* Recent Orders */}
            <section className="space-y-6">
                <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2">
                    <Package className="text-emerald-600" /> My Recent Orders
                </h2>
                <div className="space-y-4">
                    {orders.length === 0 ? (
                        <p className="text-gray-500 italic">No orders yet.</p>
                    ) : (
                        orders.map((order) => (
                            <div key={order.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex justify-between items-center">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600">
                                        <Package />
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-900">Order #{order.id}</p>
                                        <p className="text-xs text-gray-400">{new Date(order.created_at).toLocaleString()}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-black text-gray-900">रु {order.total_amount}</p>
                                    <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                                        order.status === 'delivered' ? 'bg-emerald-100 text-emerald-700' :
                                        order.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-700'
                                    }`}>
                                        {order.status}
                                    </span>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </section>
        </div>
    );
};

export default CustomerDashboard;
