import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../services/auth";
import "../styles/auth.css";

export default function LoginPage() {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(form);
      navigate("/products");
    } catch (err) {
      alert(err);
    }
  };

  return (
    <div className="auth-container">
      <h2>ورود</h2>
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
        <button type="submit">ورود</button>
      </form>
      <p>
    
    حساب کاربری ندارید؟   <Link to="/register">ثبت‌نام کنید</Link>   
      </p>
    </div>
  );
}
