



import React from "react";
import { Route, Routes, useLocation } from "react-router-dom";

// Protected Routes
import ProtectedRoute from "./Context/ProtectedRoute";
import ProtectedAdmin from "./Context/ProtectedAdmin";

// PAGES
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import Orders from "./pages/Orders";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Blog from "./pages/Blog";
import BlogDetails from "./pages/BlogDetails";
import Collections from "./pages/Collections";
import CollectionDetails from "./pages/CollectionDetails";
import Favorites from "./pages/Favorites";
import NotFound from "./pages/NotFound";

// COMPONENTS
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// DASHBOARD
import DashboardLayout from "./Dashboards/DashboardLayour";
import DashboardHome from "./Dashboards/DashbordHome";
import Users from "./Dashboards/Users";
import ProductsDash from "./Dashboards/Products";
import OrdersDash from "./Dashboards/Orderss";
import Reviews from "./Dashboards/Reviews";
import Settings from "./Dashboards/Setings";
import AddProduct from "./Dashboards/AddProduct";

const App = () => {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");

  return (
    <>
      {!isDashboard && <Navbar />}

      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/collections/:name" element={<CollectionDetails />} />
        <Route path="/favorites" element={<Favorites />} />

        {/* AUTH ROUTES */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* USER PROTECTED ROUTES */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-profile"
          element={
            <ProtectedRoute>
              <EditProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />

        <Route
          path="/order-success"
          element={
            <ProtectedRoute>
              <OrderSuccess />
            </ProtectedRoute>
          }
        />

        {/* ADMIN DASHBOARD ROUTES */}
        <Route
          path="/dashboard"
          element={
            <ProtectedAdmin>
              <DashboardLayout />
            </ProtectedAdmin>
          }
        >
          <Route index element={<DashboardHome />} />
          <Route path="users" element={<Users />} />
          <Route path="products" element={<ProductsDash />} />
          <Route path="products/add" element={<AddProduct />} />
          <Route path="orders" element={<OrdersDash />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      {!isDashboard && <Footer />}
    </>
  );
};

export default App;