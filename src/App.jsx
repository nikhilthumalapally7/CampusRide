
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import { useAuth } from "./context/AuthContext";
import BusPass from "./pages/BusPass";
import RoutePage from "./pages/Route";
import Payments from "./pages/Payments";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/AdminDashboard";

function ProtectedRoute({ children }) {
  const { user } = useAuth();


  function AdminRoute({ children }) {
  const { user } = useAuth();

  return user?.role === "admin"
    ? children
    : <Navigate to="/dashboard" replace />;
}

  return user ? children : <Navigate to="/login" replace />;
}

function AdminRoute({ children }) {
  const { user } = useAuth();

  return user?.role === "admin"
    ? children
    : <Navigate to="/dashboard" replace />;
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

                  <Route
            path="/bus-pass"
            element={
              <ProtectedRoute>
                <BusPass />
              </ProtectedRoute>
            }
          />

                <Route
      path="/route"
      element={
        <ProtectedRoute>
          <RoutePage />
        </ProtectedRoute>
      }
    />

        <Route
      path="/payments"
      element={
        <ProtectedRoute>
          <Payments />
        </ProtectedRoute>
      }
    />

        <Route
      path="/profile"
      element={
        <ProtectedRoute>
          <Profile />
        </ProtectedRoute>
      }
    />

    <Route
  path="/admin"
  element={
    <AdminRoute>
      <AdminDashboard />
    </AdminRoute>
  }
/>

      </Routes>

      <Footer />
    </>
  );
}

export default App;
