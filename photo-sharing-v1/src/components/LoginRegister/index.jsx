import React, { useState } from "react";
import { postModel } from "../../lib/fetchModelData";

const emptyForm = {
  login_name: "", password: "", password2: "", first_name: "", last_name: "",
  location: "", description: "", occupation: "",
};

function LoginRegister({ onLogin }) {
  const [loginName, setLoginName] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function login(event) {
    event.preventDefault();
    setError("");
    try {
      const user = await postModel("/admin/login", { login_name: loginName, password: loginPassword });
      onLogin(user);
    } catch (problem) {
      setError(problem.message);
    }
  }

  async function register(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    if (form.password !== form.password2) {
      setError("Mật khẩu nhập lại không khớp.");
      return;
    }
    try {
      await postModel("/user", {
        login_name: form.login_name,
        password: form.password,
        first_name: form.first_name,
        last_name: form.last_name,
        location: form.location,
        description: form.description,
        occupation: form.occupation,
      });
      setMessage("Đăng ký thành công. Bạn có thể đăng nhập.");
      setForm(emptyForm);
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
          <input value={loginName} onChange={(event) => setLoginName(event.target.value)} required />
        </label>
        <label>Mật khẩu
          <input type="password" value={loginPassword} onChange={(event) => setLoginPassword(event.target.value)} required />
        </label>
        <button type="submit">Đăng nhập</button>
      </form>

      <hr />

      <form onSubmit={register}>
        <h3>Đăng ký</h3>
        <div className="form-fields">
          <label>Tên đăng nhập
            <input value={form.login_name} onChange={(event) => setForm({ ...form, login_name: event.target.value })} required />
          </label>
          <label>Tên
            <input value={form.first_name} onChange={(event) => setForm({ ...form, first_name: event.target.value })} required />
          </label>
          <label>Họ
            <input value={form.last_name} onChange={(event) => setForm({ ...form, last_name: event.target.value })} required />
          </label>
          <label>Địa điểm
            <input value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} />
          </label>
          <label>Nghề nghiệp
            <input value={form.occupation} onChange={(event) => setForm({ ...form, occupation: event.target.value })} />
          </label>
          <label>Giới thiệu
            <input value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
          </label>
          <label>Mật khẩu
            <input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required />
          </label>
          <label>Nhập lại mật khẩu
            <input type="password" value={form.password2} onChange={(event) => setForm({ ...form, password2: event.target.value })} required />
          </label>
        </div>
        <button type="submit">Đăng ký</button>
      </form>
    </div>
  );
}

export default LoginRegister;
