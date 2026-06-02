import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = ({ darkMode }) => {
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    console.log("LOGIN FUNCTION CALLED");

    e.preventDefault();

    if (!form.email || !form.password) {
      toast.error("⚠️ Please fill all fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email)) {
      toast.error("❌ Invalid email address");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/login",
        {
          email: form.email,
          password: form.password
        }
      );

      // ✅ IMPORTANT: Sync with AuthContext (REAL FIX)
      login(response.data.token, response.data.user);

      toast.success("Login successful 🚀");

      setForm({
        email: "",
        password: ""
      });

      // redirect to dashboard
      navigate("/dashboard");

    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message ||
        "❌ Server error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageStyle(darkMode)}>
      <motion.div
        style={cardStyle(darkMode)}
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 style={titleStyle(darkMode)}>🔐 Welcome Back</h2>
        <p style={subTitle(darkMode)}>Login to continue</p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            style={inputStyle(darkMode)}
          />

          <div style={passwordWrapper}>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              style={inputStyle(darkMode)}
            />

            <span
              onClick={() => setShowPassword(!showPassword)}
              style={eyeIcon}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              ...buttonStyle,
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? "Logging in..." : "🚀 Login"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "18px" }}>
          Don’t have an account?{" "}
          <a href="/register" style={{ color: "#a855f7" }}>
            Register
          </a>
        </p>
      </motion.div>
    </div>
  );
};

/* ================= STYLES ================= */

const pageStyle = (darkMode) => ({
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "20px",
  background: darkMode ? "#050816" : "#f5f7fb",
  color: darkMode ? "#fff" : "#111827"
});

const cardStyle = (darkMode) => ({
  width: "100%",
  maxWidth: "380px",
  padding: "40px",
  borderRadius: "18px",
  background: darkMode ? "#0f172a" : "#fff",
  border: darkMode ? "1px solid #a855f7" : "1px solid #e5e7eb"
});

const titleStyle = () => ({
  textAlign: "center"
});

const subTitle = () => ({
  textAlign: "center",
  marginBottom: "20px"
});

const inputStyle = (darkMode) => ({
  width: "100%",
  padding: "14px",
  marginBottom: "15px",
  borderRadius: "12px",
  border: darkMode ? "1px solid #a855f7" : "1px solid #ccc"
});

const passwordWrapper = {
  position: "relative"
};

const eyeIcon = {
  position: "absolute",
  right: "12px",
  top: "35%",
  cursor: "pointer"
};

const buttonStyle = {
  width: "100%",
  padding: "13px",
  borderRadius: "12px",
  border: "none",
  background: "linear-gradient(90deg,#6a11cb,#2575fc)",
  color: "white",
  fontWeight: "bold"
};

export default Login;