import { useQuery } from "@tanstack/react-query";
import { client } from "@/shared/api";
import type { Registration } from "./types";

/** Every exam and practice the candidate was assigned. */
export function useRegistrations() {
  return useQuery({
    queryKey: ["my-registrations"],
    queryFn: () => client<Registration[]>("/registrations/mine"),
  });
}
