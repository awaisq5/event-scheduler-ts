import { useState } from "react";
import type { EventInput } from "../schema/event";

type Props = {
  initialValue?: EventInput;
  onSubmit: (input: EventInput) => void;
  submitLabel: string;
};

const empty: EventInput = {
  title: "",
  description: "",
  date: "",
  time: "",
  location: "",
};

export default function EventForm({ initialValue = empty, onSubmit, submitLabel }: Props) {
  const [form, setForm] = useState<EventInput>(initialValue);

  function update<K extends keyof EventInput>(key: K, value: EventInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onSubmit(form);
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label className="label">
        Title
        <input value={form.title} onChange={(e) => update("title", e.target.value)} />
      </label>

      <label className="label">
        Date
        <input type="date" value={form.date} onChange={(e) => update("date", e.target.value)} />
      </label>

      <label className="label">
        Time
        <input type="time" value={form.time} onChange={(e) => update("time", e.target.value)} />
      </label>

      <label className="label">
        Location
        <input value={form.location} onChange={(e) => update("location", e.target.value)} />
      </label>

      <label className="label">
        Description
        <textarea rows={4} value={form.description} onChange={(e) => update("description", e.target.value)} />
      </label>

      <button className="btn" type="submit">
        {submitLabel}
      </button>
    </form>
  );
}