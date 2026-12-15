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
      setError("Vui lòng nhập tên đăng nhập và mật khẩu.");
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
      setError("Vui lòng nhập tên đăng nhập.");
      return;
    }
    if (!firstName.trim()) {
      setError("Vui lòng nhập tên.");
      return;
    }
    if (!lastName.trim()) {
      setError("Vui lòng nhập họ.");
      return;
    }
    if (!password.trim()) {
      setError("Vui lòng nhập mật khẩu.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Mật khẩu nhập lại không khớp.");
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
      setMessage("Đăng ký thành công. Bạn có thể đăng nhập.");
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
    <div className="login-register">
      <h2>Chào mừng đến với ứng dụng chia sẻ ảnh</h2>
      {error && <p className="error">{error}</p>}
      {message && <p className="success">{message}</p>}

      <form onSubmit={login}>
        <h3>Đăng nhập</h3>
        <label>Tên đăng nhập
          <input value={loginName} onChange={(event) => setLoginName(event.target.value)} />
        </label>
        <label>Mật khẩu
          <input type="password" value={loginPassword} onChange={(event) => setLoginPassword(event.target.value)} />
        </label>
        <button type="submit">Đăng nhập</button>
      </form>

      <div className="divider"></div>

      <form onSubmit={register}>
        <h3>Đăng ký</h3>
        <div className="form-fields">
          <label>Tên đăng nhập
            <input value={username} onChange={(event) => setUsername(event.target.value)} />
          </label>
          <label>Tên
            <input value={firstName} onChange={(event) => setFirstName(event.target.value)} />
          </label>
          <label>Họ
            <input value={lastName} onChange={(event) => setLastName(event.target.value)} />
          </label>
          <label>Địa điểm
            <input value={location} onChange={(event) => setLocation(event.target.value)} />
          </label>
          <label>Nghề nghiệp
            <input value={occupation} onChange={(event) => setOccupation(event.target.value)} />
          </label>
          <label>Giới thiệu
            <input value={description} onChange={(event) => setDescription(event.target.value)} />
          </label>
          <label>Mật khẩu
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
          </label>
          <label>Nhập lại mật khẩu
            <input type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} />
          </label>
        </div>
        <button type="submit">Đăng ký</button>
      </form>
    </div>
  );
}

export default LoginRegister;
