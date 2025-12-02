import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { CartProvider } from './context/CartContext';
import { AdminProvider } from './context/AdminContext';

// Layout
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Chatbot from './components/common/Chatbot';

// Pages publiques
import Home from './pages/Home';
import Services from './pages/Services';
import Products from './pages/Products';
import Contact from './pages/Contact';
import Cart from './pages/Cart';

// Pages Admin
import AdminLogin from './pages/admin/AdminLogin';
import AdminRegister from './pages/admin/AdminRegister';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminLayout from './pages/admin/AdminLayout';
import AdminOrders from './pages/admin/AdminOrders';
import AdminProducts from './pages/admin/AdminProducts';
import AdminServices from './pages/admin/AdminServices';
import AdminMessages from './pages/admin/AdminMessages';
import AdminGallery from './pages/admin/AdminGallery';

const App: React.FC = () => {
    return (
        <HelmetProvider>
            <AdminProvider>
                <CartProvider>
                    <Router>
                        <Routes>
                            {/* Routes publiques */}
                            <Route path="/" element={<><Header /><Home /><Footer /><Chatbot /></>} />
                            <Route path="/services" element={<><Header /><Services /><Footer /><Chatbot /></>} />
                            <Route path="/products" element={<><Header /><Products /><Footer /><Chatbot /></>} />
                            <Route path="/contact" element={<><Header /><Contact /><Footer /><Chatbot /></>} />
                            <Route path="/cart" element={<><Header /><Cart /><Footer /><Chatbot /></>} />

                            {/* Routes Admin */}
                            <Route path="/login" element={<AdminLogin />} />
                            <Route path="/admin/login" element={<AdminLogin />} />
                            <Route path="/admin/register" element={<AdminRegister />} />
                            
                            <Route path="/admin" element={<AdminLayout />}>
                                <Route index element={<AdminDashboard />} />
                                <Route path="dashboard" element={<AdminDashboard />} />
                                <Route path="orders" element={<AdminOrders />} />
                                <Route path="products" element={<AdminProducts />} />
                                <Route path="services" element={<AdminServices />} />
                                <Route path="messages" element={<AdminMessages />} />
                                <Route path="gallery" element={<AdminGallery />} />
                            </Route>
                        </Routes>
                    </Router>
                </CartProvider>
            </AdminProvider>
        </HelmetProvider>
    );
};

export default App;