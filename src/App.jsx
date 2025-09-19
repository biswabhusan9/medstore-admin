import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom"
import Login from "./pages/login/Login"
import Signup from "./pages/login/Signup";
import ProtectedRoute from "./components/ProtectedRoute"
import Layout from "./components/layout/Layout"
import Dashboard from "./pages/dashboard/Dashboard"
import Slides from "./pages/slides/Slides"
import SlideForm from "./pages/slides/SlideForm"   // ✅ Import SlideForm
import Categories from "./pages/categories/Categories"
import Products from "./pages/products/Products"
import Users from "./pages/users/Users"
import Orders from "./pages/orders/Orders"
import EditProduct from "./pages/products/EditProduct"
import AddProduct from "./pages/products/AddProduct"
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import CategoryForm from "./pages/categories/CategoryForm"
import OrderDetails from "./pages/orders/OrderDetails"
import Profile from "./pages/login/Profile";




function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          {/* Public Route */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />


          {/* Dashboard */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Layout>
                  <Profile />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout>
                  <Dashboard />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* ✅ Home Slider */}
          <Route
            path="/slides"
            element={
              <ProtectedRoute>
                <Layout>
                  <Slides />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/slides/new"
            element={
              <ProtectedRoute>
                <Layout>
                  <SlideForm />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/slides/:id/edit"
            element={
              <ProtectedRoute>
                <Layout>
                  <SlideForm />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Categories */}
          <Route
            path="/categories"
            element={
              <ProtectedRoute>
                <Layout>
                  <Categories />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/categories/new"
            element={
              <ProtectedRoute>
                <Layout>
                  <CategoryForm />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/categories/:id/edit"
            element={
              <ProtectedRoute>
                <Layout>
                  <CategoryForm />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Products */}
          <Route
            path="/products"
            element={
              <ProtectedRoute>
                <Layout>
                  <Products />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/products/new"
            element={
              <ProtectedRoute>
                <Layout>
                  <AddProduct />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/products/:id/edit"
            element={
              <ProtectedRoute>
                <Layout>
                  <EditProduct />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Users */}
          <Route
            path="/users"
            element={
              <ProtectedRoute>
                <Layout>
                  <Users />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Orders */}
          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <Layout>
                  <Orders />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders/:orderId"
            element={
              <ProtectedRoute>
                <Layout>
                  <OrderDetails />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </div>
  )
}

export default App
