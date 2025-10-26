import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import StudentLogin from "./pages/StudentLogin";
import AdminLogin from "./pages/AdminLogin";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./components/Admin/AdminDashboard";
import NotFound from "./pages/NotFound";
import AddStudent from "./pages/AddStudent";


const PrivateRoute = ({ children }) => {
  const userRole = localStorage.getItem("userRole"); 
  return userRole ? children : <Navigate to="/" replace />;
};

const App = () => {
  return (
    <Layout>
      <Routes>
     
        <Route path="/" element={<Home />} />
        <Route path="/student-login" element={<StudentLogin />} />
        <Route path="/add-student" element={<AddStudent />} />
        <Route path="/admin-login" element={<AdminLogin />} />

        <Route
          path="/student-dashboard"
          element={
            <PrivateRoute>
              <StudentDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin-dashboard"
          element={
            <PrivateRoute>
              <AdminDashboard />
            </PrivateRoute>
          }
        />


        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
};

export default App;
