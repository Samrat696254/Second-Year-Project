import { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import AuthContext, { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import DashboardLayout from './components/DashboardLayout';

import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Home from './pages/public/Home';
import Restaurants from './pages/public/Restaurants';
import RestaurantDetail from './pages/public/RestaurantDetail';
import Cart from './pages/customer/Cart';
import Checkout from './pages/customer/Checkout';
import CustomerDashboard from './pages/customer/Dashboard';
import CustomerOrders from './pages/customer/Orders';
import CustomerProfile from './pages/customer/Profile';
import CustomerMenu from './pages/customer/Menu';
import AdminDashboard from './pages/admin/AdminDashboard';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';
import VerifyEmail from './pages/auth/VerifyEmail';
import Menu from './pages/public/Menu';
import NotFound from './pages/public/NotFound';

import ProtectedRoute from './components/ProtectedRoute';

function AppContent() {
  const auth = useContext(AuthContext);
  const user = auth?.user;
  if (!auth) {
    console.error('[App] AuthContext missing — ensure AuthProvider wraps the app.');
    return null;
  }
  const location = useLocation();
  const hideNavbarPaths = [
    '/login', '/register', '/forgot-password', '/reset-password', '/verify-email',
    '/dashboard', '/admin-dashboard', '/orders', '/profile', '/cart', '/checkout'
  ];
  const hideFooterPaths = [
    '/login', '/register', '/forgot-password', '/reset-password', '/verify-email',
    '/dashboard', '/admin-dashboard', '/orders', '/profile', '/cart', '/checkout'
  ];
  const currentPath = location.pathname.toLowerCase().replace(/\/$/, '') || '/';

  const shouldHideNavbar = hideNavbarPaths.some(p => currentPath === p.toLowerCase()) || (currentPath === '/menu' && user?.role === 'customer');
  const shouldHideFooter = hideFooterPaths.some(p => currentPath === p.toLowerCase()) || (currentPath === '/menu' && user?.role === 'customer');

  // Define paths where the bulky footer intro should be hidden
  const hideIntroPaths = ['/cart', '/dashboard', '/admin-dashboard', '/orders', '/profile'];
  
  // Define known routes to detect 404
  const knownPaths = [
    '/', '/login', '/register', '/restaurants', '/menu', '/cart', '/checkout', 
    '/dashboard', '/admin-dashboard', '/orders', '/profile', 
    '/forgot-password', '/reset-password', '/verify-email'
  ];
  
  const isNotFound = !knownPaths.some(path => {
    if (path.includes(':')) {
      const regex = new RegExp('^' + path.replace(/:[^\/]+/, '[^/]+') + '$', 'i');
      return regex.test(location.pathname);
    }
    const normalizedPath = path.toLowerCase().replace(/\/$/, '') || '/';
    return currentPath === normalizedPath;
  });

  const shouldHideIntro = isNotFound || hideIntroPaths.some(path => currentPath === path.toLowerCase());

  const getDashboard = (role) => {
    switch(role) {
      case 'admin': return <AdminDashboard />;
      default: return <CustomerDashboard />;
    }
  };

  return (
    <>
      {!shouldHideNavbar && <Navbar />}
      <CartDrawer />
      <main className={shouldHideNavbar ? '' : 'pt-20'}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={
            user?.role === 'customer' ? (
              <ProtectedRoute allowedRoles={['customer']}>
                <DashboardLayout><CustomerMenu /></DashboardLayout>
              </ProtectedRoute>
            ) : <Menu />
          } />
          <Route path="/cart" element={
            user?.role === 'customer' ? (
              <ProtectedRoute allowedRoles={['customer']}>
                <DashboardLayout><Cart /></DashboardLayout>
              </ProtectedRoute>
            ) : <Cart />
          } />
          <Route path="/checkout" element={
            user?.role === 'customer' ? (
              <ProtectedRoute allowedRoles={['customer']}>
                <DashboardLayout><Checkout /></DashboardLayout>
              </ProtectedRoute>
            ) : <Checkout />
          } />

          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Role-Based Dashboard Redirection */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <DashboardLayout>
                {getDashboard(user?.role)}
              </DashboardLayout>
            </ProtectedRoute>
          } />

          {/* Orders page */}
          <Route path="/orders" element={
            <ProtectedRoute allowedRoles={['customer', 'admin']}>
              <DashboardLayout>
                {user?.role === 'admin' ? <AdminDashboard /> : <CustomerOrders />}
              </DashboardLayout>
            </ProtectedRoute>
          } />

          {/* Profile Route (Shared) */}
          <Route path="/profile" element={
            <ProtectedRoute>
              <DashboardLayout><CustomerProfile /></DashboardLayout>
            </ProtectedRoute>
          } />

          {/* Admin Routes */}
          <Route path="/admin-dashboard" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardLayout><AdminDashboard /></DashboardLayout>
            </ProtectedRoute>
          } />

          {/* Fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!shouldHideFooter && <Footer hideIntro={shouldHideIntro} />}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <AppContent />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
