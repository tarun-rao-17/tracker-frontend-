import React from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { login } from '../api/auth'
import { Link } from "react-router-dom";


const Login = () => {
  const [error, setError] = React.useState(null);
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const { login: saveToken } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const data = await login({ username, password });
      saveToken(data.access_token);
      navigate("/doubts");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-card card">
      <h2>Sign in</h2>

      {error && <p style={{ color: "#ffb4b4" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
          <button type="submit" className="btn">Login</button>
          <Link to="/register" className="muted">Create account</Link>
        </div>
      </form>
    </div>
  );
};

export default Login;