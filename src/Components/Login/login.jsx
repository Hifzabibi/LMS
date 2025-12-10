import React from "react";

import "./Login.css";

function Login() {
  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>

        <input type="text" placeholder="Enter Username" />
        <input type="password" placeholder="Enter Password" />

        <button className="login-button">Login</button>
      </div>
    </div>
  );
}

export default Login;
