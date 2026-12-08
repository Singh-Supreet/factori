"use client";

import { useState, type FormEvent } from "react";

export function NewsletterForm() {
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDone(true);
  };

  return (
    <form className="news-form" onSubmit={onSubmit}>
      <input type="email" placeholder="you@company.com" required aria-label="Email address" />
      <button className="btn btn--accent btn--sm" type="submit">{done ? "Subscribed ✓" : "Subscribe"}</button>
    </form>
  );
}
