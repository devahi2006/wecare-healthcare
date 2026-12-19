
import { useState } from "react";
import {
  Link,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import "./Login.css";

const API_URL =
  "https://wecare-backend-8aw2.onrender.com/api/users/login";

function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      alert("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Invalid email or password."
        );
      }

      if (!data.token) {
        throw new Error("JWT token not received.");
      }

      // Save JWT token
      localStorage.setItem("token", data.token);

      // Save user details
      const loggedInUser = {
        name: data.name,
        email: data.email,
        role: data.role,
      };

      localStorage.setItem(
        "user",
        JSON.stringify(loggedInUser)
      );

      window.dispatchEvent(
        new Event("userChanged")
      );

      alert("Login successful!");

     const redirect = searchParams.get("redirect");

navigate(redirect || "/doctors", {
  replace: true,
});

      // Only allow internal redirects
      const destination =
        redirect &&
        redirect.startsWith("/") &&
        !redirect.startsWith("//")
          ? redirect
          : "/";

      navigate(destination, { replace: true });

    } catch (error) {
      console.error("Login error:", error);

      alert(
        error.message || "Unable to connect to server."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <h1>Login to WeCare</h1>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p>
          Don't have an account?{" "}
          <Link to="/register">
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
