import { useContext, useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import "./Login.css";

export default function Login() {
  const { login, user } = useContext(AuthContext);

  const navigate = useNavigate();

  const location = useLocation();
  const from = location.state?.from || "/";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
  if (user) {
    navigate(from, { replace: true });
  }
}, [user, navigate, from]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    const result = await login(username, password);

    setLoading(false);

    if (result.success) {
  navigate(from, { replace: true });
} else {
  setError("Unauthorized Login! Invalid username or password.");
}
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>ShopzyKart</h1>

        <p>Sign in to continue</p>

        <form onSubmit={handleSubmit}>
          <label>Username</label>

          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <p className="error">
              {error}
            </p>
          )}

          <button type="submit">
  {loading ? "Signing In..." : "Login"}
</button>

</form>

<div className="signup-link">
  New User?{" "}
  <Link to="/signup">
    Sign Up
  </Link>
</div>
</div>
</div>
  );
}