import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ Import useNavigate
import axios from "axios";

const AdminLogin = () => {
  const navigate = useNavigate(); // ✅ Initialize navigate
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/admin/login", {
        email,
        password,
      });

      if (res.data.success) {
        // ✅ Save token
        localStorage.setItem("adminToken", res.data.token);

        // ✅ Show success message
        setMessage("Login successful ✅");

        // ✅ Navigate to dashboard
        navigate("/dashboard");
      } else {
        setMessage(res.data.message || "Login failed ❌");
      }
    } catch (err) {
      if (err.response) {
        // Server responded with a status outside 2xx
        if (err.response.status === 400) {
          setMessage("Invalid email or password ❌");
        } else if (err.response.status === 500) {
          setMessage("Server error, please try again later ⚠️");
        } else {
          setMessage(err.response.data.message || "Login failed ❌");
        }
      } else if (err.request) {
        setMessage("Cannot connect to server 🚫");
      } else {
        setMessage("Unexpected error occurred ⚠️");
      }
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          width: "300px",
          padding: "20px",
          border: "1px solid gray",
          borderRadius: "10px",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Admin Login</h2>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ padding: "10px" }}
        />
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ padding: "10px" }}
        />
        <button
          type="submit"
          style={{
            padding: "10px",
            backgroundColor: "blue",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Login
        </button>
        {message && (
          <p
            style={{
              textAlign: "center",
              color: message.includes("✅") ? "green" : "red",
            }}
          >
            {message}
          </p>
        )}
      </form>
    </div>
  );
};

export default AdminLogin;
