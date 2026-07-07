import { LoginForm } from "./LoginForm";

export const metadata = {
  title: "Login Admin — Senada",
};

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-cream px-6 dark:bg-ink">
      <div className="w-full max-w-sm">
        <h1 className="text-center font-display text-3xl font-bold text-copper">
          Senada
        </h1>
        <p className="mt-2 text-center font-body text-sm text-ink/60 dark:text-cream/60">
          Masuk ke dashboard admin
        </p>
        <LoginForm />
      </div>
    </main>
  );
}
