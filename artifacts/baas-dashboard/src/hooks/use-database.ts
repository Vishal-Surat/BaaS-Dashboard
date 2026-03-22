import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { mockDb, simulateLatency } from "@/lib/mock-db";

export function useTables(projectId: string) {
  return useQuery({
    queryKey: ['tables', projectId],
    queryFn: async () => {
      await simulateLatency(400);
      return mockDb.getTables(projectId);
    },
    enabled: !!projectId,
  });
}

export function useAddRow() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ tableId, projectId, row }: { tableId: string, projectId: string, row: Record<string, any> }) => {
      await simulateLatency(500);
      mockDb.addTableRow(tableId, row);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['tables', variables.projectId] });
    },
  });
}

export function useDeleteRow() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ tableId, projectId, rowId }: { tableId: string, projectId: string, rowId: string }) => {
      await simulateLatency(400);
      mockDb.deleteTableRow(tableId, rowId);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['tables', variables.projectId] });
    },
  });
}
