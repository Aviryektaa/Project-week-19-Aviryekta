import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../services/auth";
import "../styles/auth.css";

export default function RegisterPage() {
  const [form, setForm] = useState({ username: "", password: "", confirm: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      alert("رمزها یکسان نیستند");
      return;
    }
    try {
      await registerUser({ username: form.username, password: form.password });
      alert("ثبت‌نام موفق بود");
      navigate("/products");
    } catch (err) {
      alert(err);
    }
  };

  return (
    <div className="auth-container">
      <h2>ثبت‌نام</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="username"
          placeholder="نام کاربری"
          value={form.username}
          onChange={handleChange}
        />
        <input
          name="password"
          type="password"
          placeholder="رمز عبور"
          value={form.password}
          onChange={handleChange}
        />
        <input
          name="confirm"
          type="password"
          placeholder="تکرار رمز عبور"
          value={form.confirm}
          onChange={handleChange}
        />
        <button type="submit">ثبت‌نام</button>
      </form>
      <p>
       حساب کاربری دارید؟ <Link to="/login">ورود</Link>
      </p>
    </div>
  );
}
