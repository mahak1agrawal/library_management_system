import React, { useState } from "react";
import API from "../api";

function Login() {
    const createAdmin = async () => {
  try {
    await API.post("/auth/register", {
      name: "Admin",
      email: "admin@gmail.com",
      password: "123456",
      role: "admin"
    });

    alert("Admin Created Successfully");
  } catch (err) {
    alert("Error creating admin");
  }
  };
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    if (!email || !password) {
      alert("All fields required");
      return;
    }

    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      window.location.href = "/dashboard";
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} /><br /><br />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} /><br /><br />
      <button onClick={login}>Login</button>
      
      <button onClick={createAdmin}>Create Admin</button>
    </div>
  );
}

export default Login;