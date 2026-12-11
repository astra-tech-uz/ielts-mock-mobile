export const ROUTES = {
  login: "/login",
  register: "/register",
  dashboard: "/dashboard",
  schedule: "/schedule",
  results: "/results",
  progress: "/progress",
  guide: "/guide",
  account: "/account",
  /** My submitted answers for one exam or practice. */
  answers: (registrationId: string) => `/results/${registrationId}`,
} as const;
