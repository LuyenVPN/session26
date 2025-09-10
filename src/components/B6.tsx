import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function B6() {
  const userData = {
    email: "admin@gmail.com",
    password: "123",
    role: "Admin",
  };

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();
   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    setError(""); 
  };


  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      form.email === userData.email &&
      form.password === userData.password &&
      form.role === userData.role
    ) {
    localStorage.setItem("isLogin", "true");
      navigate("/account");
    } else {
      setError("Thong tin dang nhap khong dung");
    }
  };
  return (
    <form onSubmit={handleLogin}>
      <h2>Dang nhap</h2>
      <input
        type="email"
        placeholder="Nhap email"
        name="email"
        value={form.email}
        onChange={handleChange}
      />
      <br />
      <input
        type="password"
        placeholder="Nhap mat khau"
        name="password"
        value={form.password}
        onChange={handleChange}
      />
      <br />
      <select
        name="role"
        value={form.role}
        onChange={handleChange}
      >
        <option value="">-- Chon quyen --</option>
        <option value="Admin">Admin</option>
        <option value="User">User</option>
      </select>
      <br />
      <button type="submit" >
        Dang nhap
      </button>
      {error && <p style={{ color: "red"}}>{error}</p>}
    </form>
  );
}
