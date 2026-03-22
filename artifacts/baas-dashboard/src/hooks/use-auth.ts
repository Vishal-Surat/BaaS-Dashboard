import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { mockDb, simulateLatency } from "@/lib/mock-db";

export function useUser() {
  return useQuery({
    queryKey: ['user'],
    queryFn: async () => {
      await simulateLatency(300);
      return mockDb.getUser();
    },
  });
}

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ email, name }: { email: string; name?: string }) => {
      await simulateLatency(800);
      return mockDb.login(email, name);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      await simulateLatency(400);
      mockDb.logout();
    },
    onSuccess: () => {
      queryClient.setQueryData(['user'], null);
      queryClient.clear();
    },
  });
}
