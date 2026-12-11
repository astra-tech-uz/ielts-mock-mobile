import { Suspense } from "react";
import { Outlet, ScrollRestoration } from "react-router";
import { AppShell } from "@/widgets/app-shell";
import { BrandRouteLoader } from "@/shared/ui";
import { ProtectedRoute } from "./guards";
import { RouteFocusManager } from "./route-focus-manager";

/**
 * While a page's code downloads, show that page's outline. Pages without a shape of their own get the brand loader.
 */
export const withSuspense = (el: React.ReactNode, fallback: React.ReactNode = <BrandRouteLoader />) => (
  <Suspense fallback={fallback}>
    {el}
    <RouteFocusManager />
  </Suspense>
);

/** The shell around every signed-in page. */
export function ShellLayout() {
  return (
    <ProtectedRoute>
      <AppShell>
        <Outlet />
        <ScrollRestoration />
      </AppShell>
    </ProtectedRoute>
  );
}
