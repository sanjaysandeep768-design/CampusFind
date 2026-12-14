
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [loginType, setLoginType] = useState("student");

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Handle login
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://https://campusfind-backend-5c1z.onrender.com/api/auth/login",
        form
      );

      const { token, user } = response.data;

      if (!token || !user) {
        throw new Error("Invalid login response.");
      }

      // Verify account role
      if (user.role !== loginType) {
        setError(
          loginType === "admin"
            ? "This account is not an administrator account."
            : "Please select Admin Login for your administrator account."
        );
        return;
      }

      // Store login details
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      // Redirect according to role
      if (user.role === "admin") {
        navigate("/admin-dashboard");
      } else {
        navigate("/student-dashboard");
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      <form className="auth-card" onSubmit={handleSubmit}>

        {/* Heading */}
        <div className="login-heading">
          <h1>Welcome Back</h1>
          <p>Login to your CampusFind account</p>
        </div>

        {/* Student and Admin Selection */}
        <div className="login-type-selection">

          <button
            type="button"
            className={
              loginType === "student"
                ? "login-type-btn active"
                : "login-type-btn"
            }
            onClick={() => {
              setLoginType("student");
              setError("");
            }}
          >
            <span className="role-icon">🎓</span>
            <span className="role-title">Student Login</span>
            <small>Access your student account</small>
          </button>

          <button
            type="button"
            className={
              loginType === "admin"
                ? "login-type-btn active admin-active"
                : "login-type-btn"
            }
            onClick={() => {
              setLoginType("admin");
              setError("");
            }}
          >
            <span className="role-icon">🛡️</span>
            <span className="role-title">Admin Login</span>
            <small>Manage CampusFind</small>
          </button>

        </div>

        {/* Selected Login Heading */}
        <h3 className="login-subtitle">
          {loginType === "admin"
            ? "Administrator Login"
            : "Student Login"}
        </h3>

        {/* Error Message */}
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {/* Email */}
        <label htmlFor="email">Email Address</label>

        <input
          id="email"
          type="email"
          name="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
          required
        />

        {/* Password */}
        <label htmlFor="password">Password</label>

        <input
          id="password"
          type="password"
          name="password"
          placeholder="Enter your password"
          value={form.password}
          onChange={handleChange}
          required
        />

        {/* Submit */}
        <button
          className="auth-submit"
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Logging in..."
            : loginType === "admin"
              ? "Login as Admin"
              : "Login as Student"}
        </button>

        {/* Register Link */}
        {loginType === "student" && (
          <p className="auth-bottom">
            Don't have an account?{" "}
            <Link to="/register">Register</Link>
          </p>
        )}

        {/* Home Link */}
        <Link className="home-link" to="/">
          Back to Home
        </Link>

      </form>
    </div>
  );
}

export default Login;
