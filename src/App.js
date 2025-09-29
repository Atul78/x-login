// LoginPage.jsx
import React, { useState } from "react";

const App = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check empty fields
    if (!username || !password) {
      setError("Both fields are required");
      return;
    }

    // Check credentials
    if (username === "user" && password === "password") {
      setLoggedIn(true);
      setError("");
    } else {
      setError("Invalid username or password");
      setLoggedIn(false);
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      {loggedIn ? (
        <p>Welcome, {username}</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div>
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div>
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit">Login</button>
          {error && <p style={{ color: "red" }}>{error}</p>}
        </form>
      )}
    </div>
  );
};

export default App;
