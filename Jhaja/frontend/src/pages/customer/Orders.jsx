import { useState, useEffect, useContext } from 'react';
import { getUserOrders } from '../../services/orderService';
import AuthContext from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { Package, Clock, CheckCircle, XCircle } from 'lucide-react';

const CustomerOrders = () => {
    const { user } = useContext(AuthContext);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) fetchOrders();
    }, [user]);

    const fetchOrders = async () => {
        try {
            const data = await getUserOrders(user.id);
            setOrders(data);
        } catch (error) {
            console.error('Error fetching orders:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Loading your history...</div>;

    return (
        <div className="p-8 max-w-5xl mx-auto space-y-8">
            <header>
                <h1 className="text-3xl font-black text-gray-900 tracking-tight">My Orders</h1>
                <p className="text-gray-500 font-medium">Track your previous and current food orders.</p>
            </header>

            {!orders || orders.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border-2 border-dashed border-gray-100">
                    <Package size={48} className="mx-auto text-gray-300 mb-4" />
                    <p className="text-gray-500 font-bold">You haven't placed any orders yet.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.map((order) => (
                        <div key={order.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div className="flex items-center gap-4">
                                <div className={`p-3 rounded-xl ${
                                    order.status === 'preparing' || order.status === 'accepted' || order.status === 'delivered' || order.status === 'out_for_delivery' ? 'bg-emerald-50 text-emerald-600' :
                                    order.status === 'cancelled' || order.status === 'rejected' ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-600'
                                }`}>
                                    <Package />
                                </div>
                                <div className="min-w-0">
                                    <h4 className="font-bold text-gray-900">Order #{order.id}</h4>
                                    <p className="text-xs text-gray-400">{new Date(order.created_at).toLocaleString()}</p>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end">
                                <div className="text-right">
                                    <p className="text-lg font-black text-gray-900">रु {order.total_amount}</p>
                                    <p className={`text-[10px] font-black uppercase tracking-widest ${
                                        order.status === 'preparing' || order.status === 'accepted' || order.status === 'delivered' || order.status === 'out_for_delivery' ? 'text-emerald-600' :
                                        order.status === 'cancelled' || order.status === 'rejected' ? 'text-red-600' : 'text-amber-600'
                                    }`}>
                                        {order.status}
                                    </p>
                                </div>
                                {order.status === 'pending' ? <Clock className="text-amber-400" size={20} /> :
                                 order.status === 'cancelled' || order.status === 'rejected' ? <XCircle className="text-red-500" size={20} /> :
                                 <CheckCircle className="text-emerald-500" size={20} />}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CustomerOrders;
