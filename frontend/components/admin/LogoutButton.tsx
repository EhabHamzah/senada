import { logoutAction } from "@/lib/auth/actions";
import { AppIcon } from "@/components/ui/AppIcon";
import { ICONS } from "@/lib/icons";

export function LogoutButton() {
  return (
    <form action={logoutAction}>
      <button
        type="submit"
        className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 font-body text-sm text-ink/60 hover:bg-copper/5 hover:text-ink dark:text-cream/60 dark:hover:text-cream"
      >
        <AppIcon icon={ICONS.logOut} width={18} />
        Keluar
      </button>
    </form>
  );
}
