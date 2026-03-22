import { useState, useEffect } from "react";
import { useRoute, useLocation } from "wouter";
import { useProject, useUpdateProject, useDeleteProject } from "@/hooks/use-projects";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Settings2, AlertTriangle } from "lucide-react";

export default function Settings() {
  const [, params] = useRoute("/projects/:id/settings");
  const projectId = params?.id || "";
  const [, setLocation] = useLocation();
  const { data: project, isLoading } = useProject(projectId);
  const { mutate: updateProject, isPending: isUpdating } = useUpdateProject();
  const { mutate: deleteProject, isPending: isDeleting } = useDeleteProject();
  const { toast } = useToast();

  const [formData, setFormData] = useState({ name: "", region: "", environment: "" });

  useEffect(() => {
    if (project) {
      setFormData({
        name: project.name,
        region: project.region,
        environment: project.environment
      });
    }
  }, [project]);

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    updateProject(
      { id: projectId, ...formData },
      {
        onSuccess: () => {
          toast({
            title: "Settings saved",
            description: "Your project settings have been updated successfully.",
          });
        }
      }
    );
  };

  const handleDelete = () => {
    deleteProject(projectId, {
      onSuccess: () => {
        toast({
          title: "Project deleted",
          description: "The project has been permanently deleted.",
          variant: "destructive"
        });
        setLocation("/dashboard");
      }
    });
  };

  if (isLoading) return <AppLayout><div className="flex justify-center p-12"><Loader2 className="animate-spin h-8 w-8 text-primary" /></div></AppLayout>;
  if (!project) return <AppLayout><div>Not found</div></AppLayout>;

  return (
    <AppLayout>
      <div className="flex flex-col gap-8 pb-8 max-w-3xl">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Settings2 className="h-6 w-6 text-primary" />
            Project Settings
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">Manage your project configuration and danger zones.</p>
        </div>

        <form onSubmit={handleUpdate}>
          <Card className="border-border/50 bg-card/50 shadow-md">
            <CardHeader>
              <CardTitle>General Settings</CardTitle>
              <CardDescription>Update basic information about this project.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name">Project Name</Label>
                <Input 
                  id="name" 
                  value={formData.name} 
                  onChange={e => setFormData({...formData, name: e.target.value})} 
                  className="max-w-md bg-background"
                />
              </div>
              <div className="space-y-2">
                <Label>Region</Label>
                <Select value={formData.region} onValueChange={v => setFormData({...formData, region: v})}>
                  <SelectTrigger className="max-w-md bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="us-east-1">US East (N. Virginia)</SelectItem>
                    <SelectItem value="us-west-2">US West (Oregon)</SelectItem>
                    <SelectItem value="eu-west-1">EU (Ireland)</SelectItem>
                    <SelectItem value="ap-southeast-1">Asia Pacific (Singapore)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Environment</Label>
                <Select value={formData.environment} onValueChange={v => setFormData({...formData, environment: v})}>
                  <SelectTrigger className="max-w-md bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="development">Development</SelectItem>
                    <SelectItem value="staging">Staging</SelectItem>
                    <SelectItem value="production">Production</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
            <CardFooter className="border-t border-border/50 pt-5 flex justify-end bg-muted/20">
              <Button type="submit" disabled={isUpdating || !formData.name}>
                {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        </form>

        <Card className="border-destructive/30 bg-destructive/5 shadow-md">
          <CardHeader>
            <CardTitle className="text-destructive flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Danger Zone
            </CardTitle>
            <CardDescription className="text-destructive/80">
              Irreversible and destructive actions for this project.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-foreground">Delete Project</h4>
                <p className="text-sm text-muted-foreground mt-1 max-w-md">
                  Permanently delete this project, its database, and all associated data. This action cannot be undone.
                </p>
              </div>
              
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" className="shadow-sm">Delete Project</Button>
                </AlertDialogTrigger>
                <AlertDialogContent className="border-destructive/30">
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete your project
                      "<strong className="text-foreground">{project.name}</strong>" and wipe all its data from our servers.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction 
                      onClick={(e) => {
                        e.preventDefault();
                        handleDelete();
                      }}
                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      disabled={isDeleting}
                    >
                      {isDeleting ? "Deleting..." : "Yes, delete project"}
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
