import { Routes, Route } from "react-router-dom";
import Register   from "../pages/auth/Register";
import Login      from "../pages/auth/Login";
import Dashboard  from "../pages/Dashboard";
import UsersList  from "../pages/UsersList";
import ProductList from "../pages/products/ProductsList";
import ProductForm from "../pages/products/ProductForm";
import ProtectedRoute from "../router/ProtectedRoute";

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      } />
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      } />
      
      <Route path="dashboard/users" element={
        <ProtectedRoute>
          <UsersList />
        </ProtectedRoute>
      } />
      <Route path="dashboard/products" element={
        <ProtectedRoute>
          <ProductList />
        </ProtectedRoute>
      } />
      <Route path="dashboard/products/productForm" element={
        <ProtectedRoute>
          <ProductForm />
        </ProtectedRoute>
      } />
      <Route path="/login"    element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}