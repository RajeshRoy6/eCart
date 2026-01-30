import React, { Suspense } from 'react';
import './App.css';
import { Route, Routes } from 'react-router-dom';

// Components
import Header from './components/Header';
import Home from './components/Home';
import Users from './components/Users';
import NotFound from './components/NotFound';
import ProductDetails from './components/ProductDetails';
import Cart from './components/Cart';
import Login from './components/Login';

// Context Providers
import CartProvider from './context/CartProvider';
import UserProvider from './context/UserProvider';

// Lazy-loaded component
const LazyProducts = React.lazy(() => import('./components/Products'));

function App() {
  return (
    <UserProvider>
      <CartProvider>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/products"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <LazyProducts />
              </Suspense>
            }
          />
          <Route path="/users" element={<Users />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </CartProvider>
    </UserProvider>
  );
}

export default App;
