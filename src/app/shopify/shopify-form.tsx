"use client";

import { useActionState } from "react";
import { submitEnquiry, type State } from "../contact/actions";

const field =
  "mt-2 w-full rounded-xl border border-brand-ink bg-transparent px-4 py-3 text-base outline-none focus:ring-2 focus:ring-brand-ink focus:ring-offset-2 focus:ring-offset-brand-paper";

export default function ShopifyForm() {
  const [state, action, pending] = useActionState<State, FormData>(submitEnquiry, {
    status: "idle",
  });

  if (state.status === "success") {
    return (
      <p role="status" className="text-xl font-semibold">
        Thanks, we have your message and will get back to you soon.
      </p>
    );
  }

  return (
    <form action={action} className="space-y-6">
      <input type="hidden" name="source" value="shopify-landing" />
      <label className="block text-base font-semibold">
        Name
        <input name="name" required maxLength={100} autoComplete="name" defaultValue={state.values?.name} className={`${field} font-normal`} />
      </label>
      <label className="block text-base font-semibold">
        Email
        <input name="email" type="email" required maxLength={200} autoComplete="email" defaultValue={state.values?.email} className={`${field} font-normal`} />
      </label>
      <label className="block text-base font-semibold">
        Phone <span className="font-normal text-brand-muted">(optional)</span>
        <input name="phone" type="tel" maxLength={30} autoComplete="tel" defaultValue={state.values?.phone} className={`${field} font-normal`} />
      </label>
      <label className="block text-base font-semibold">
        Tell us about your store
        <textarea name="details" required maxLength={3000} rows={5} defaultValue={state.values?.details} className={`${field} font-normal`} />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {state.status === "error" && (
        <p role="alert" className="text-base font-semibold">{state.message}</p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-brand-coral px-8 py-4 text-base font-semibold text-brand-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-ink disabled:opacity-50"
      >
        {pending ? "Sending..." : "Start a project"}
      </button>
    </form>
  );
}
