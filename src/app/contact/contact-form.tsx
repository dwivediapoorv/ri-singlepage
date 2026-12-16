"use client";

import { useActionState } from "react";
import { submitEnquiry, type State } from "./actions";

const field =
  "mt-2 w-full rounded-xl border border-paper/25 bg-transparent px-4 py-3 text-base outline-none transition-colors focus:border-paper";

export default function ContactForm() {
  const [state, action, pending] = useActionState<State, FormData>(submitEnquiry, {
    status: "idle",
  });

  if (state.status === "success") {
    return (
      <p role="status" className="mt-10 text-lg">
        Thanks, we have your message and will get back to you soon.
      </p>
    );
  }

  return (
    <form action={action} className="mt-10 space-y-6">
      <label className="block text-sm">
        Name
        <input name="name" required maxLength={100} autoComplete="name" defaultValue={state.values?.name} className={field} />
      </label>
      <label className="block text-sm">
        Email
        <input name="email" type="email" required maxLength={200} autoComplete="email" defaultValue={state.values?.email} className={field} />
      </label>
      <label className="block text-sm">
        Phone <span className="opacity-60">(optional)</span>
        <input name="phone" type="tel" maxLength={30} autoComplete="tel" defaultValue={state.values?.phone} className={field} />
      </label>
      <label className="block text-sm">
        Tell us about your project
        <textarea name="details" required maxLength={3000} rows={5} defaultValue={state.values?.details} className={field} />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {state.status === "error" && (
        <p role="alert" className="text-sm">{state.message}</p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-paper px-8 py-4 font-semibold text-ink transition-opacity hover:opacity-85 disabled:opacity-50"
      >
        {pending ? "Sending..." : "Send"}
      </button>
    </form>
  );
}
