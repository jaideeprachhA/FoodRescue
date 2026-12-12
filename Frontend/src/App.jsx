import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Public pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import FoodDetails from "./pages/FoodDetails";
import About from "./pages/About";
import HowItWorks from "./pages/HowItWorks";
import NotFound from "./pages/NotFound";

// Donor pages
import DonorDashboard from "./pages/donor/DonorDashboard";
import MyListings from "./pages/donor/MyListings";
import CreateFood from "./pages/donor/CreateFood";
import DonorRequests from "./pages/donor/DonorRequests";

// NGO pages
import NGODashboard from "./pages/ngo/NGODashboard";
import BrowseFood from "./pages/ngo/BrowseFood";
import MyRequests from "./pages/ngo/MyRequests";

// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import ManageFoods from "./pages/admin/ManageFoods";
import ManageRequests from "./pages/admin/ManageRequests";

import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />

      <div className="main-content">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />

          {/* About and How It Works */}
          <Route path="/about" element={<About />} />
          <Route path="/how-it-works" element={<HowItWorks />} />

          {/* Food Details - Login Required */}
          <Route element={<ProtectedRoute />}>
            <Route path="/foods/:id" element={<FoodDetails />} />
          </Route>

          {/* Donor Routes */}
          <Route element={<ProtectedRoute allowedRoles={["DONOR"]} />}>
            <Route
              path="/donor/dashboard"
              element={<DonorDashboard />}
            />
            <Route
              path="/donor/listings"
              element={<MyListings />}
            />
            <Route
              path="/donor/create-food"
              element={<CreateFood />}
            />
            <Route
              path="/donor/requests"
              element={<DonorRequests />}
            />
          </Route>

          {/* NGO Routes */}
          <Route element={<ProtectedRoute allowedRoles={["NGO"]} />}>
            <Route
              path="/ngo/dashboard"
              element={<NGODashboard />}
            />
            <Route
              path="/ngo/browse-food"
              element={<BrowseFood />}
            />
            <Route
              path="/ngo/requests"
              element={<MyRequests />}
            />
          </Route>

          {/* Admin Routes */}
          <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
            <Route
              path="/admin/dashboard"
              element={<AdminDashboard />}
            />
            <Route
              path="/admin/users"
              element={<ManageUsers />}
            />
            <Route
              path="/admin/foods"
              element={<ManageFoods />}
            />
            <Route
              path="/admin/requests"
              element={<ManageRequests />}
            />
          </Route>

          {/* 404 Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;