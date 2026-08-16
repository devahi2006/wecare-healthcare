import { useState } from "react";
import {
  Link,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    const users = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    const existingUser = users.find(
      (user) =>
        user.email === email &&
        user.password === password
    );

    if (!existingUser) {
      alert("Invalid email or password.");
      return;
    }

    // Save logged-in user
    const loggedInUser = {
      name: existingUser.name,
      email: existingUser.email,
    };

    localStorage.setItem(
      "user",
      JSON.stringify(loggedInUser)
    );

    // Tell Navbar that the user has logged in
    window.dispatchEvent(
      new Event("userChanged")
    );

    // Redirect after login
    const redirect = searchParams.get("redirect");

    if (redirect === "/appointment") {
      navigate("/appointment");
    } else {
      navigate("/");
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
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">
            Login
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