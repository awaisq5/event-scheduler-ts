import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LoginSchema, type LoginInput } from "../schema/auth";
import { login } from "../services/authStorage";

export default function LoginPage() {
  const nav = useNavigate();
  const [form, setForm] = useState<LoginInput>({ email: "", password: "" });
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof LoginInput>(key: K, value: LoginInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const parsed = LoginSchema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }

    const res = login(parsed.data.email, parsed.data.password);
    if (!res.ok) {
      setError(res.message);
      return;
    }

    nav("/events");
  }

  return (
    <section>
      <h2>Login</h2>
      {error ? <p className="error">{error}</p> : null}

      <form className="form" onSubmit={handleSubmit}>
        <label className="label">
          Email
          <input value={form.email} onChange={(e) => update("email", e.target.value)} />
        </label>

        <label className="label">
          Password
          <input type="password" value={form.password} onChange={(e) => update("password", e.target.value)} />
        </label>

        <button className="btn" type="submit">
          Login
        </button>
      </form>
    </section>
  );
}