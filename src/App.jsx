import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';

import UserLayout from './layouts/UserLayout';
import AdminLayout from './layouts/AdminLayout';

import Home from './pages/user/Home';
import Cart from './pages/user/Cart';
import Wishlist from './pages/user/Wishlist';
import ProductDetails from './pages/user/ProductDetails';
import AuthPage from './pages/user/AuthPage';
import CheckoutPage from './pages/user/CheckoutPage';

import Dashboard from './pages/admin/Dashboard';
import Products from './pages/admin/Products';
import Orders from './pages/admin/Orders';
import Customers from './pages/admin/Customers';
import Inventory from './pages/admin/Inventory';
import Settings from './pages/admin/Settings';
import Categories from './pages/admin/Categories';
import Reviews from './pages/admin/Reviews';
import Offers from './pages/admin/Offers';

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Routes>
          {/* User */}
          <Route path="/" element={<UserLayout><Home /></UserLayout>} />
          <Route path="/home" element={<UserLayout><Home /></UserLayout>} />
          <Route path="/product/:id" element={<UserLayout><ProductDetails /></UserLayout>} />
          <Route path="/cart" element={<UserLayout><Cart /></UserLayout>} />
          <Route path="/wishlist" element={<UserLayout><Wishlist /></UserLayout>} />
          <Route path="/auth" element={<AuthPage />} />
          <Route
            path="/checkout"
            element={
              <UserLayout>
                <CheckoutPage />
              </UserLayout>
            }
          />

          {/* Admin */}
          <Route path="/admin" element={<AdminLayout><Dashboard /></AdminLayout>} />
          <Route path="/admin/products" element={<AdminLayout><Products /></AdminLayout>} />
          <Route path="/admin/orders" element={<AdminLayout><Orders /></AdminLayout>} />
          <Route path="/admin/customers" element={<AdminLayout><Customers /></AdminLayout>} />
          <Route path="/admin/inventory" element={<AdminLayout><Inventory /></AdminLayout>} />
          <Route path="/admin/settings" element={<AdminLayout><Settings /></AdminLayout>} />
          <Route path="/admin/categories" element={<AdminLayout><Categories /></AdminLayout>} />
          <Route path="/admin/reviews" element={<AdminLayout><Reviews /></AdminLayout>} />
          <Route path="/admin/offers" element={<AdminLayout><Offers /></AdminLayout>} />
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  );
}