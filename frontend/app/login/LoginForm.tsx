"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "@/lib/auth/actions";

const initialState: LoginState = {};

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState
  );

  return (
    <form action={formAction} className="mt-8 space-y-4">
      <div>
        <label
          htmlFor="username"
          className="block font-body text-sm text-ink/70 dark:text-cream/70"
        >
          Username
        </label>
        <input
          id="username"
          name="username"
          type="text"
          required
          autoComplete="username"
          className="mt-1 w-full rounded-xl border border-copper/25 bg-transparent px-4 py-2.5 font-body text-sm outline-none focus:border-copper"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="block font-body text-sm text-ink/70 dark:text-cream/70"
        >
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="mt-1 w-full rounded-xl border border-copper/25 bg-transparent px-4 py-2.5 font-body text-sm outline-none focus:border-copper"
        />
      </div>

      {state.error && (
        <p role="alert" className="font-body text-sm text-red-500">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-full bg-copper px-6 py-3 font-body text-sm font-medium text-ink disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isPending ? "Memproses..." : "Masuk"}
      </button>
    </form>
  );
}
