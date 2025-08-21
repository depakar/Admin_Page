import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  const isLoggedIn = !!localStorage.getItem("adminToken"); // check if token exists

  return (
    <Router>
      <Routes>
        {/* Default route: redirect to login */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Login route */}
        <Route path="/login" element={<AdminLogin />} />

        {/* Dashboard route: protected */}
        <Route
          path="/dashboard"
          element={isLoggedIn ? <AdminDashboard /> : <Navigate to="/login" />}
        />
      </Routes>
    </Router>
  );
}

export default App;
