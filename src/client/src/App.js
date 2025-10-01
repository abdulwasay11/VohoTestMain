import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tenantInfo, setTenantInfo] = useState({
    subdomain: "-",
    name: "-",
  });
  const [activeForm, setActiveForm] = useState("register");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    loginEmail: "",
    loginPassword: "",
    phoneNumber: "",
  });
  const [result, setResult] = useState({ message: "", type: "" });
  const [token, setToken] = useState("");

  // Get tenant information from subdomain
  useEffect(() => {
    const getTenantInfo = () => {
      const host = window.location.host;
      const parts = host.split(".");
      let subdomain = parts[0];

      // Handle localhost case - for development, default to 'test'
      if (subdomain === "localhost" || subdomain === "127.0.0.1") {
        subdomain = "test";
      }

      setTenantInfo({
        subdomain: subdomain,
        name: subdomain.charAt(0).toUpperCase() + subdomain.slice(1) + " Corp",
      });
    };

    getTenantInfo();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const showResult = (message, type) => {
    setResult({ message, type });
    setTimeout(() => {
      setResult({ message: "", type: "" });
    }, 5000);
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          password: formData.password,
          subdomain: tenantInfo.subdomain,
        }),
      });

      let data;
      try {
        data = await response.json();
      } catch (jsonError) {
        // If JSON parsing fails, it's likely an HTML error page
        await response.text(); // Consume the response body
        data = {
          message: `Server error: ${response.status} ${response.statusText}`,
        };
      }

      if (response.ok) {
        showResult(
          `Registration successful! Welcome, ${data.user.firstName}!`,
          "success"
        );
      } else {
        showResult(`Registration failed: ${data.message}`, "error");
      }
    } catch (error) {
      showResult(`Registration failed: ${error.message}`, "error");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.loginEmail,
          password: formData.loginPassword,
        }),
      });

      let data;
      try {
        data = await response.json();
      } catch (jsonError) {
        // If JSON parsing fails, it's likely an HTML error page
        await response.text(); // Consume the response body
        data = {
          message: `Server error: ${response.status} ${response.statusText}`,
        };
      }

      if (response.ok) {
        setToken(data.token);
        localStorage.setItem("token", data.token);
        showResult(
          `Login successful! Welcome back, ${data.user.firstName}!`,
          "success"
        );
      } else {
        showResult(`Login failed: ${data.message}`, "error");
      }
    } catch (error) {
      showResult(`Login failed: ${error.message}`, "error");
    }
  };

  const handleCall = async (e) => {
    e.preventDefault();

    if (!token) {
      showResult("Please login first to make a call", "error");
      return;
    }

    try {
      const response = await fetch("/api/vapi/call", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          phoneNumber: formData.phoneNumber,
        }),
      });

      let data;
      try {
        data = await response.json();
      } catch (jsonError) {
        // If JSON parsing fails, it's likely an HTML error page
        await response.text(); // Consume the response body
        data = {
          message: `Server error: ${response.status} ${response.statusText}`,
        };
      }

      if (response.ok) {
        showResult(
          `Call initiated successfully! Call ID: ${data.call.id}`,
          "success"
        );
      } else {
        showResult(`Call failed: ${data.message}`, "error");
      }
    } catch (error) {
      showResult(`Call failed: ${error.message}`, "error");
    }
  };

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1>Voho SaaS Platform</h1>
        </header>

        <div className="tenant-info card">
          <h3>Current Tenant Information</h3>
          <div className="info-item">
            <span className="label">Subdomain:</span>
            <span className="value">{tenantInfo.subdomain}</span>
          </div>
          <div className="info-item">
            <span className="label">Tenant Name:</span>
            <span className="value">{tenantInfo.name}</span>
          </div>
        </div>

        <div className="form-selector">
          <button
            className={`selector-btn ${
              activeForm === "register" ? "active" : ""
            }`}
            onClick={() => setActiveForm("register")}
          >
            Register
          </button>
          <button
            className={`selector-btn ${activeForm === "login" ? "active" : ""}`}
            onClick={() => setActiveForm("login")}
          >
            Login
          </button>
          <button
            className={`selector-btn ${activeForm === "call" ? "active" : ""}`}
            onClick={() => setActiveForm("call")}
          >
            Make Call
          </button>
        </div>

        {activeForm === "register" && (
          <div className="form-section card">
            <h2>User Registration</h2>
            <form onSubmit={handleRegister}>
              <div className="form-group">
                <label htmlFor="firstName">First Name</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="lastName">Last Name</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <button type="submit" className="submit-btn">
                Register
              </button>
            </form>
          </div>
        )}

        {activeForm === "login" && (
          <div className="form-section card">
            <h2>User Login</h2>
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label htmlFor="loginEmail">Email</label>
                <input
                  type="email"
                  id="loginEmail"
                  name="loginEmail"
                  value={formData.loginEmail}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="loginPassword">Password</label>
                <input
                  type="password"
                  id="loginPassword"
                  name="loginPassword"
                  value={formData.loginPassword}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <button type="submit" className="submit-btn">
                Login
              </button>
            </form>
          </div>
        )}

        {activeForm === "call" && (
          <div className="form-section card">
            <h2>Make Test Call</h2>
            <form onSubmit={handleCall}>
              <div className="form-group">
                <label htmlFor="phoneNumber">Phone Number</label>
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  placeholder="+1234567890"
                  required
                />
              </div>
              <button type="submit" className="submit-btn">
                Make Call
              </button>
            </form>
          </div>
        )}

        {result.message && (
          <div className={`result ${result.type}`}>{result.message}</div>
        )}
      </div>
    </div>
  );
}

export default App;
