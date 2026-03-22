import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { mockDb, simulateLatency, Project } from "@/lib/mock-db";

export function useProjects() {
  return useQuery({
    queryKey: ['projects'],
    queryFn: async () => {
      await simulateLatency();
      return mockDb.getProjects();
    },
  });
}

export function useProject(id: string) {
  return useQuery({
    queryKey: ['projects', id],
    queryFn: async () => {
      await simulateLatency(300);
      const project = mockDb.getProject(id);
      if (!project) throw new Error('Project not found');
      return project;
    },
    enabled: !!id,
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Partial<Project>) => {
      await simulateLatency(1000);
      return mockDb.createProject(data);
    },
    onSuccess: (newProject) => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      // Pre-populate the cache for the new project
      queryClient.setQueryData(['projects', newProject.id], newProject);
    },
  });
}

export function useUpdateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...data }: Partial<Project> & { id: string }) => {
      await simulateLatency(600);
      return mockDb.updateProject(id, data);
    },
    onSuccess: (updatedProject) => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      queryClient.setQueryData(['projects', updatedProject.id], updatedProject);
    },
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await simulateLatency(1000);
      mockDb.deleteProject(id);
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      queryClient.removeQueries({ queryKey: ['projects', id] });
    },
  });
}
