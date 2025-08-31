import { useForm } from "../hooks/useForm";

export default function Signup() {
  const { values, handleChange, resetForm } = useForm({ email: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Signing up with ${values.email}`);
    resetForm();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>📝 Signup</h2>
      <input name="email" value={values.email} onChange={handleChange} placeholder="Email" />
      <input type="password" name="password" value={values.password} onChange={handleChange} placeholder="Password" />
      <button type="submit">Signup</button>
    </form>
  );
}
