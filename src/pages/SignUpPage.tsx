import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { SignUpSchema, type SignUpInput } from "../schema/auth";
import { signUp } from "../services/authStorage";

export default function SignUpPage() {
  const nav = useNavigate();
  const [form, setForm] = useState<SignUpInput>({ name: "", email: "", password: "" });
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof SignUpInput>(key: K, value: SignUpInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const parsed = SignUpSchema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }

    const res = signUp(parsed.data);
    if (!res.ok) {
      setError(res.message);
      return;
    }

    nav("/events");
  }

  return (
    <section>
      <h2>Sign up</h2>
      {error ? <p className="error">{error}</p> : null}

      <form className="form" onSubmit={handleSubmit}>
        <label className="label">
          Name
          <input value={form.name} onChange={(e) => update("name", e.target.value)} />
        </label>

        <label className="label">
          Email
          <input value={form.email} onChange={(e) => update("email", e.target.value)} />
        </label>

        <label className="label">
          Password
          <input type="password" value={form.password} onChange={(e) => update("password", e.target.value)} />
        </label>

        <button className="btn" type="submit">
          Create account
        </button>
      </form>
    </section>
  );
}