import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setRole }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "admin123") {
      localStorage.setItem("role", "admin");
      setRole("admin");
      navigate("/admin");
    } else if (username === "user" && password === "user123") {
      localStorage.setItem("role", "user");
      setRole("user");
      navigate("/user");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="vh-100 d-flex justify-content-center align-items-center bg-primary bg-gradient">
      <div className="card shadow-lg p-4 rounded-4" style={{ width: "400px" }}>
        <h2 className="text-center mb-4 text-primary fw-bold">
          Welcome Back 👋
        </h2>

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Username</label>
            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="Enter username"
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control form-control-lg"
              placeholder="Enter password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="btn btn-primary btn-lg w-100 rounded-pill shadow-sm">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;