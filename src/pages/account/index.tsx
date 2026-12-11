import { useState } from "react";
import { useAuthStore } from "@/app/stores/auth.store";
import { useLogout } from "@/features/auth/model/use-auth";
import { ChangePasswordModal } from "@/features/auth/ui/change-password-modal";
import { ServerForm } from "@/features/center";
import { env } from "@/shared/config";
import { Modal, PageHeader, PagePanel } from "@/shared/ui";

const row =
  "flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-5 py-3 text-left text-sm font-semibold active:bg-canvas";

export default function AccountPage() {
  const user = useAuthStore((state) => state.user);
  const logout = useLogout();
  const [open, setOpen] = useState<"password" | "server" | null>(null);

  return (
    <div className="space-y-5">
      <PageHeader title="Account" description={user?.email} />
      <PagePanel className="divide-y divide-hairline">
        <button type="button" className={`${row} text-navy`} onClick={() => setOpen("password")}>
          Change password
        </button>
        <button type="button" className={`${row} text-navy`} onClick={() => setOpen("server")}>
          Exam center
          <span className="min-w-0 truncate font-normal text-muted">{new URL(env.backend).host}</span>
        </button>
        <button
          type="button"
          className={`${row} text-brand-dark`}
          disabled={logout.isPending}
          onClick={() => logout.mutate()}
        >
          Sign out
        </button>
      </PagePanel>

      {open === "password" && <ChangePasswordModal onClose={() => setOpen(null)} />}
      <Modal open={open === "server"} onClose={() => setOpen(null)} title="Exam center">
        <ServerForm current={env.backend} />
      </Modal>
    </div>
  );
}
