import type { ReactNode } from "react";
import { NavLink, useLocation } from "react-router";
import { ROUTES } from "@/shared/config";
import { Icon, type IconName } from "./nav-icons";

const TABS: { to: string; label: string; icon: IconName }[] = [
  { to: ROUTES.dashboard, label: "Home", icon: "home" },
  { to: ROUTES.schedule, label: "Schedule", icon: "calendar" },
  { to: ROUTES.results, label: "Results", icon: "award" },
  { to: ROUTES.progress, label: "Progress", icon: "chart" },
  { to: ROUTES.account, label: "Account", icon: "user" },
];

/** The signed-in app: a page above the tab bar. */
export function AppShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  return (
    <div className="min-h-dvh bg-canvas">
      <div aria-hidden className="safe-top fixed inset-x-0 top-0 z-30 bg-canvas" />
      <main id="main-content" tabIndex={-1} className="safe-page mx-auto max-w-2xl px-4 focus:outline-none">
        <div key={pathname} className="page-enter">
          {children}
        </div>
      </main>
      <nav aria-label="Main" className="safe-bottom fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface">
        <ul className="mx-auto flex max-w-2xl">
          {TABS.map(({ to, label, icon }) => (
            <li key={to} className="flex-1">
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2 ${
                    isActive ? "text-brand-dark" : "text-muted"
                  }`
                }
              >
                <Icon name={icon} className="size-[22px]" />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
