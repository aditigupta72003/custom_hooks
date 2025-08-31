import { useForm } from "../hooks/useForm";

export default function Login() {
  const { values, handleChange, resetForm } = useForm({ username: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Logging in as ${values.username}`);
    resetForm();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>🔑 Login</h2>
      <input name="username" value={values.username} onChange={handleChange} placeholder="Username" />
      <input type="password" name="password" value={values.password} onChange={handleChange} placeholder="Password" />
      <button type="submit">Login</button>
    </form>
  );
}
