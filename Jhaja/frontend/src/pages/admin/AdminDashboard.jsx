import { useState, useEffect, useContext } from 'react';
import { getAllOrders, updateOrderStatus } from '../../services/orderService';
import AuthContext from '../../context/AuthContext';
import { Package, CheckCircle, XCircle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const data = await getAllOrders();
            setOrders(data);
        } catch (error) {
            console.error('Error fetching orders:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (orderId, newStatus) => {
        try {
            await updateOrderStatus(orderId, newStatus);
            fetchOrders(); // Refresh list
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    if (loading) return <div className="p-8 text-center">Loading...</div>;

    return (
        <div className="p-8 space-y-12">
            <header>
                <h1 className="text-3xl font-black text-gray-900">Admin Command Center</h1>
                <p className="text-gray-500">Manage all incoming food orders in real-time.</p>
            </header>

            <section className="space-y-6">
                <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2">
                    <Package className="text-emerald-600" /> All Customer Orders
                </h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left bg-white rounded-3xl shadow-sm border border-gray-100">
                        <thead>
                            <tr className="border-b border-gray-100">
                                <th className="p-6 text-[10px] font-black uppercase text-gray-400">Order ID</th>
                                <th className="p-6 text-[10px] font-black uppercase text-gray-400">Customer</th>
                                <th className="p-6 text-[10px] font-black uppercase text-gray-400">Amount</th>
                                <th className="p-6 text-[10px] font-black uppercase text-gray-400">Status</th>
                                <th className="p-6 text-[10px] font-black uppercase text-gray-400">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {orders && orders.length > 0 ? orders.map((order) => (
                                <tr key={order.id} className="hover:bg-gray-50 transition">
                                    <td className="p-6 font-bold text-gray-900">#{order.id}</td>
                                    <td className="p-6">
                                        <p className="font-bold text-gray-900">{order.customer_name}</p>
                                        <p className="text-[10px] text-gray-400">{new Date(order.created_at).toLocaleString()}</p>
                                    </td>
                                    <td className="p-6 font-black text-emerald-600">रु {order.total_amount}</td>
                                    <td className="p-6">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                                            order.status === 'preparing' || order.status === 'accepted' ? 'bg-emerald-100 text-emerald-700' :
                                            order.status === 'cancelled' || order.status === 'rejected' ? 'bg-red-100 text-red-700' :
                                            order.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                                            order.status === 'delivered' ? 'bg-blue-100 text-blue-700' :
                                            order.status === 'out_for_delivery' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700'
                                        }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="p-6">
                                        {order.status === 'pending' && (
                                            <div className="flex gap-2">
                                                <button 
                                                    onClick={() => handleStatusUpdate(order.id, 'accepted')}
                                                    className="p-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition"
                                                    title="Accept"
                                                >
                                                    <CheckCircle size={16} />
                                                </button>
                                                <button 
                                                    onClick={() => handleStatusUpdate(order.id, 'rejected')}
                                                    className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                                                    title="Reject"
                                                >
                                                    <XCircle size={16} />
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="5" className="p-6 text-center text-gray-500 italic">No orders found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
};

export default AdminDashboard;
