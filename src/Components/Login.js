import React, { useState } from "react";
import { IoMdClose } from "react-icons/io";

const Login = ({ onLogin, onClose }) => {
  const [username, setUsername] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    onLogin(username);
  };

  return (
    <div className="login-overlay">
      <div className="login-modal">
        <div className="close-btn" onClick={onClose}>
          <IoMdClose />
        </div>
        <h2>Welcome to OnePlay</h2>
        <p>Please enter your name to continue</p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoFocus
          />
          <button type="submit">Start Watching</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
