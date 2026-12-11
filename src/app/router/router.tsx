import { lazy } from "react";
import { createBrowserRouter, Navigate } from "react-router";
import { ROUTES } from "@/shared/config";
import { CandidateAnswersSkeleton, CandidateListSkeleton, CandidateResultsSkeleton } from "@/shared/ui";
import { GuestRoute } from "./guards";
import { ShellLayout, withSuspense } from "./route-elements";

const LoginPage = lazy(() => import("@/pages/login"));
const RegisterPage = lazy(() => import("@/pages/register"));
const HomePage = lazy(() => import("@/pages/home"));
const SchedulePage = lazy(() => import("@/pages/schedule"));
const ResultsPage = lazy(() => import("@/pages/results"));
const AnswersPage = lazy(() => import("@/pages/answers"));
const ProgressPage = lazy(() => import("@/pages/progress"));
const GuidePage = lazy(() => import("@/pages/guide"));
const AccountPage = lazy(() => import("@/pages/account"));
const NotFoundPage = lazy(() => import("@/pages/not-found"));

const page = (label: string) => <CandidateListSkeleton label={label} />;

export const router = createBrowserRouter([
  { path: ROUTES.login, element: withSuspense(<GuestRoute><LoginPage /></GuestRoute>) },
  { path: ROUTES.register, element: withSuspense(<GuestRoute><RegisterPage /></GuestRoute>) },
  { path: "/", element: <Navigate to={ROUTES.dashboard} replace /> },
  {
    element: <ShellLayout />,
    children: [
      { path: ROUTES.dashboard, element: withSuspense(<HomePage />, page("Home")) },
      { path: ROUTES.schedule, element: withSuspense(<SchedulePage />, page("Schedule")) },
      { path: ROUTES.results, element: withSuspense(<ResultsPage />, <CandidateResultsSkeleton />) },
      { path: ROUTES.answers(":registrationId"), element: withSuspense(<AnswersPage />, <CandidateAnswersSkeleton />) },
      { path: ROUTES.progress, element: withSuspense(<ProgressPage />, page("Progress")) },
      { path: ROUTES.guide, element: withSuspense(<GuidePage />, page("Guide")) },
      { path: ROUTES.account, element: withSuspense(<AccountPage />, page("Account")) },
    ],
  },
  { path: "*", element: withSuspense(<NotFoundPage />) },
]);
