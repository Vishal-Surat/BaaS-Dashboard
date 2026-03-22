import { useQuery } from "@tanstack/react-query";
import { mockDb, simulateLatency } from "@/lib/mock-db";

export function useLogs(projectId: string) {
  return useQuery({
    queryKey: ['logs', projectId],
    queryFn: async () => {
      await simulateLatency(500);
      return mockDb.getLogs(projectId);
    },
    enabled: !!projectId,
  });
}
