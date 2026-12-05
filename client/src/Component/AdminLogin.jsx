
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminLogin } from "../Server/Api";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await adminLogin(form);
      navigate("/admin");
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#e8f5e9",
      padding: "20px"
    }}>
      <form
        onSubmit={handleSubmit}
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "white",
          padding: "35px",
          borderRadius: "15px",
          boxShadow: "0 5px 25px rgba(0,0,0,0.1)"
        }}
      >
        <h2 style={{
          textAlign: "center",
          color: "#14532d",
          marginBottom: "10px"
        }}>
          Nourish Earth
        </h2>

        <p style={{ textAlign: "center" }}>
          Admin Login
        </p>

        <label>Email Address</label>
        <input
          type="email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
          placeholder="Enter admin email"
          required
          style={{
            width: "100%",
            padding: "12px",
            margin: "10px 0 20px",
            border: "1px solid #ccc",
            borderRadius: "7px"
          }}
        />

        <label>Password</label>
        <input
          type="password"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
          placeholder="Enter password"
          required
          style={{
            width: "100%",
            padding: "12px",
            margin: "10px 0 20px",
            border: "1px solid #ccc",
            borderRadius: "7px"
          }}
        />

        {error && (
          <p style={{ color: "red" }}>{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "13px",
            background: "#166534",
            color: "white",
            border: "none",
            borderRadius: "7px",
            cursor: "pointer"
          }}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
