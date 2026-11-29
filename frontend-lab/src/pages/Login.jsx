import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useLocation, Navigate } from "react-router-dom";

function Login() {
  const { user, login } = useAuth();
  const [email, setEmail] = useState("");
  const location = useLocation();

  if (user) {
    return <Navigate to="/profile" replace />;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (email.trim()) {
      login(email);
    }
  }

  return (
    <div>
      <h1>Login Page</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;