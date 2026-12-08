"use client";
import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  return (
    <form className="grid gap-4" onSubmit={(e) => { e.preventDefault(); e.currentTarget.reset(); setSent(true); }}>
      <label className="field">Name<input name="name" required minLength={2} autoComplete="name" /></label>
      <label className="field">Email<input name="email" type="email" required autoComplete="email" /></label>
      <label className="field">Question<textarea name="question" required minLength={5} rows={4} /></label>
      <button className="btn" type="submit">Send question</button>
      {sent && <p role="status" className="font-bold">Demo only: your question was checked but not sent anywhere.</p>}
    </form>
  );
}
