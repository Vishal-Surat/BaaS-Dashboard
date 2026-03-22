import { useRoute } from "wouter";
import { useProject } from "@/hooks/use-projects";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { Database, Key, Activity, Users, HardDrive, Copy, Check, ExternalLink } from "lucide-react";
import { useState } from "react";

export default function ProjectDetails() {
  const [, params] = useRoute("/projects/:id");
  const projectId = params?.id || "";
  const { data: project, isLoading } = useProject(projectId);
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast({
      title: "API Key copied",
      description: "The API key has been copied to your clipboard.",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  if (isLoading) {
    return (
      <AppLayout>
        <div className="space-y-6">
          <Skeleton className="h-10 w-64" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Skeleton className="h-32" /><Skeleton className="h-32" /><Skeleton className="h-32" />
          </div>
        </div>
      </AppLayout>
    );
  }

  if (!project) return <AppLayout><div>Project not found</div></AppLayout>;

  return (
    <AppLayout>
      <div className="flex flex-col gap-8 pb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold tracking-tight">{project.name}</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider border border-primary/20">
              {project.environment}
            </span>
          </div>
          <p className="text-muted-foreground">Project ID: <code className="bg-muted px-1.5 py-0.5 rounded text-xs ml-1 font-mono">{project.id}</code></p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-card/50 border-border/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total API Requests</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">124,592</div>
              <p className="text-xs text-emerald-500 font-medium mt-1">+14% from last month</p>
            </CardContent>
          </Card>
          <Card className="bg-card/50 border-border/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">Database Size</CardTitle>
              <HardDrive className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">428 MB</div>
              <p className="text-xs text-muted-foreground mt-1">of 1 GB limit</p>
            </CardContent>
          </Card>
          <Card className="bg-card/50 border-border/50">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">2,841</div>
              <p className="text-xs text-emerald-500 font-medium mt-1">+8% from last week</p>
            </CardContent>
          </Card>
        </div>

        {/* Connection Info */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Key className="h-5 w-5 text-primary" />
              API Keys & Connection
            </CardTitle>
            <CardDescription>
              Use these keys to authenticate your API requests from your client applications.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Project URL</label>
              <div className="flex gap-2">
                <div className="flex-1 bg-muted/50 border border-border rounded-md px-3 py-2 text-sm font-mono text-muted-foreground flex items-center">
                  https://{project.id}.api.baas.com
                </div>
                <Button variant="outline" size="icon" onClick={() => copyToClipboard(`https://${project.id}.api.baas.com`)}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium flex items-center gap-2">
                  anon <span className="text-xs font-normal text-muted-foreground border px-1.5 rounded bg-muted/50">public</span>
                </label>
              </div>
              <div className="flex gap-2">
                <div className="flex-1 bg-muted/50 border border-border rounded-md px-3 py-2 text-sm font-mono text-foreground flex items-center truncate">
                  {project.apiKey}
                </div>
                <Button variant="secondary" onClick={() => copyToClipboard(project.apiKey)} className="min-w-[100px]">
                  {copied ? <Check className="mr-2 h-4 w-4 text-emerald-500" /> : <Copy className="mr-2 h-4 w-4" />}
                  {copied ? "Copied" : "Copy Key"}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                This key is safe to use in a browser if you have enabled Row Level Security for your tables.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
