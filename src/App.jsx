import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import ProductManagement from "./pages/ProductManagement/ProductManagement";
import AddProduct from "./pages/AddProduct/AddProduct";
import EditProduct from "./pages/EditProduct";
import Checkout from "./pages/Checkout/Checkout";
import Signup from "./pages/Signup/Signup";
import Login from "./pages/Login/Login";
import Profile from "./pages/Profile/Profile";
import Unauthorized from "./pages/Unauthorized/Unauthorized";
import Wishlist from "./pages/Wishlist/Wishlist";
import Cart from "./pages/Cart/Cart";
import Orders from "./pages/Orders/Orders";
import AdminOrders from "./pages/AdminOrders/AdminOrders";
import Review from "./pages/Review/Review";
import AuthProvider from "./context/AuthContext";
import WishlistProvider from "./context/WishlistContext";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <AuthProvider>
      <WishlistProvider>
        <BrowserRouter>
          <Routes>

            {/* Public Routes */}

            <Route path="/" element={<Home />} />

            <Route
              path="/product/:id"
              element={<ProductDetails />}
            />

            <Route
              path="/login"
              element={<Login />}
            />
            <Route
  path="/review"
  element={
    <ProtectedRoute>
      <Review />
    </ProtectedRoute>
  }
/>

            <Route
              path="/signup"
              element={<Signup />}
            />

            <Route
              path="/unauthorized"
              element={<Unauthorized />}
            />

            {/* Protected User Routes */}

            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />

            <Route
              path="/wishlist"
              element={
                <ProtectedRoute>
                  <Wishlist />
                </ProtectedRoute>
              }
            />

            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <Cart />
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
              path="/orders"
              element={
                <ProtectedRoute>
                  <Orders />
                </ProtectedRoute>
              }
            />

            {/* Admin Routes */}

            <Route
              path="/product-management"
              element={
                <ProtectedRoute adminOnly>
                  <ProductManagement />
                </ProtectedRoute>
              }
            />

            <Route
              path="/add-product"
              element={
                <ProtectedRoute adminOnly>
                  <AddProduct />
                </ProtectedRoute>
              }
            />

            <Route
              path="/edit-product/:id"
              element={
                <ProtectedRoute adminOnly>
                  <EditProduct />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin-orders"
              element={
                <ProtectedRoute adminOnly>
                  <AdminOrders />
                </ProtectedRoute>
              }
            />

          </Routes>
        </BrowserRouter>
      </WishlistProvider>
    </AuthProvider>
  );
}

export default App;