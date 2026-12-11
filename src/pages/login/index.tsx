import { LoginForm } from "@/features/auth/ui/login-form";
import { env, saveServer } from "@/shared/config";
import { AuthShell } from "@/widgets/auth-shell";

export default function LoginPage() {
  const changeCenter = () => {
    saveServer("");
    window.location.assign("/");
  };
  return (
    <AuthShell
      footer={
        <span className="mt-1 block">
          {new URL(env.backend).host}{" "}
          <button type="button" className="auth-link cursor-pointer" onClick={changeCenter}>
            Change center
          </button>
        </span>
      }
    >
      <LoginForm />
    </AuthShell>
  );
}
