import React, { useState } from "react";
import { postModel } from "../../lib/fetchModelData";

function LoginRegister({ onLogin }) {
  // Hai ô đăng nhập
  const [loginName, setLoginName] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Các ô đăng ký
  const [username, setUsername] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [location, setLocation] = useState("");
  const [occupation, setOccupation] = useState("");
  const [description, setDescription] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function login(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    if (!loginName.trim() || !loginPassword.trim()) {
      setError("Please enter your login name and password.");
      return;
    }
    try {
      const user = await postModel("/admin/login", {
        login_name: loginName,
        password: loginPassword,
      });
      onLogin(user);
    } catch (problem) {
      setError(problem.message);
    }
  }

  async function register(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    if (!username.trim()) {
      setError("Please enter a login name.");
      return;
    }
    if (!firstName.trim()) {
      setError("Please enter your first name.");
      return;
    }
    if (!lastName.trim()) {
      setError("Please enter your last name.");
      return;
    }
    if (!password.trim()) {
      setError("Please enter a password.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    try {
      await postModel("/user", {
        login_name: username,
        password: password,
        first_name: firstName,
        last_name: lastName,
        location: location,
        description: description,
        occupation: occupation,
      });
      setMessage("Registration successful. You can now log in.");
      setUsername("");
      setFirstName("");
      setLastName("");
      setLocation("");
      setOccupation("");
      setDescription("");
      setPassword("");
      setConfirmPassword("");
    } catch (problem) {
      setError(problem.message);
    }
  }

  return (
    <div id="loginRegister">
      <h2>Welcome to Photo Sharing</h2>
      {error && <span>{error}</span>}
      {message && <p id="success">{message}</p>}

      <form id="login" onSubmit={login}>
        <h3>Login</h3>
        <label>Login Name
          <input value={loginName} onChange={(event) => setLoginName(event.target.value)} />
        </label>
        <label>Password
          <input type="password" value={loginPassword} onChange={(event) => setLoginPassword(event.target.value)} />
        </label>
        <button type="submit">Login</button>
      </form>

      <form id="register" onSubmit={register}>
        <h3>Register</h3>
        <div id="registerFields">
          <label>Login Name
            <input value={username} onChange={(event) => setUsername(event.target.value)} />
          </label>
          <label>First Name
            <input value={firstName} onChange={(event) => setFirstName(event.target.value)} />
          </label>
          <label>Last Name
            <input value={lastName} onChange={(event) => setLastName(event.target.value)} />
          </label>
          <label>Location
            <input value={location} onChange={(event) => setLocation(event.target.value)} />
          </label>
          <label>Occupation
            <input value={occupation} onChange={(event) => setOccupation(event.target.value)} />
          </label>
          <label>Description
            <input value={description} onChange={(event) => setDescription(event.target.value)} />
          </label>
          <label>Password
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
          </label>
          <label>Confirm Password
            <input type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} />
          </label>
        </div>
        <button type="submit">Register Me</button>
      </form>
    </div>
  );
}

export default LoginRegister;
