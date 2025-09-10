import { useState } from "react";
import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useUser();
  const [form, setForm] = useState({ name: "", email: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return alert("Fill all fields!");
    login(form.name, form.email);
    navigate("/");
  };

  return (
    <div className="container mt-5">
      <h2>Login</h2>
      <form className="mt-3" onSubmit={handleSubmit}>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          className="form-control mb-2"
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="form-control mb-2"
        />
        <button className="btn btn-primary">Login</button>
      </form>
    </div>
  );
}
