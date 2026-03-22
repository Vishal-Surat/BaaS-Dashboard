import { Link, useLocation } from "wouter";
import { Database, LayoutDashboard, Activity, Settings, LogOut, ChevronDown, Rocket } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useUser, useLogout } from "@/hooks/use-auth";
import { useProjects } from "@/hooks/use-projects";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function AppSidebar() {
  const [location] = useLocation();
  const { data: user } = useUser();
  const { data: projects } = useProjects();
  const { mutate: logout } = useLogout();
  
  // Extract project ID if we are in a project route
  const match = location.match(/\/projects\/([a-zA-Z0-9-]+)/);
  const currentProjectId = match ? match[1] : null;
  const currentProject = projects?.find(p => p.id === currentProjectId);

  const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

  return (
    <Sidebar className="border-r border-border/50 bg-sidebar">
      <SidebarHeader className="h-16 flex items-center px-4 border-b border-border/50">
        {currentProjectId ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex w-full items-center justify-between gap-2 rounded-md p-1 hover:bg-sidebar-accent transition-colors">
                <div className="flex items-center gap-2 truncate">
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <Database className="h-4 w-4" />
                  </div>
                  <div className="flex flex-col items-start text-sm">
                    <span className="font-semibold text-sidebar-foreground truncate max-w-[120px]">
                      {currentProject?.name || 'Loading...'}
                    </span>
                    <span className="text-xs text-muted-foreground">{currentProject?.environment}</span>
                  </div>
                </div>
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">Switch Project</div>
              {projects?.map(p => (
                <DropdownMenuItem key={p.id} asChild>
                  <Link href={`/projects/${p.id}`} className="cursor-pointer">
                    {p.name}
                  </Link>
                </DropdownMenuItem>
              ))}
              <div className="h-px bg-border my-1" />
              <DropdownMenuItem asChild>
                <Link href="/dashboard" className="cursor-pointer">View all projects</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Link href="/dashboard" className="flex items-center gap-2 px-2 hover:opacity-80 transition-opacity">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Rocket className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg tracking-tight text-foreground">BaaS Platform</span>
          </Link>
        )}
      </SidebarHeader>

      <SidebarContent className="py-4">
        {currentProjectId ? (
          <SidebarGroup>
            <SidebarGroupLabel className="text-xs font-medium text-muted-foreground tracking-wider uppercase mb-2">Project</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild isActive={location === `/projects/${currentProjectId}`}>
                    <Link href={`/projects/${currentProjectId}`}>
                      <LayoutDashboard className="h-4 w-4" />
                      <span>Overview</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild isActive={location === `/projects/${currentProjectId}/database`}>
                    <Link href={`/projects/${currentProjectId}/database`}>
                      <Database className="h-4 w-4" />
                      <span>Database</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild isActive={location === `/projects/${currentProjectId}/logs`}>
                    <Link href={`/projects/${currentProjectId}/logs`}>
                      <Activity className="h-4 w-4" />
                      <span>Logs & Analytics</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>

            <div className="my-4 px-4"><div className="h-px bg-border/50" /></div>

            <SidebarGroupLabel className="text-xs font-medium text-muted-foreground tracking-wider uppercase mb-2">Configuration</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild isActive={location === `/projects/${currentProjectId}/settings`}>
                    <Link href={`/projects/${currentProjectId}/settings`}>
                      <Settings className="h-4 w-4" />
                      <span>Settings</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ) : (
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild isActive={location === `/dashboard`}>
                    <Link href="/dashboard">
                      <LayoutDashboard className="h-4 w-4" />
                      <span>All Projects</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter className="border-t border-border/50 p-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex w-full items-center gap-3 rounded-md p-2 hover:bg-sidebar-accent transition-colors">
              <Avatar className="h-8 w-8 rounded-md border border-border/50">
                <AvatarFallback className="bg-primary/10 text-primary text-xs rounded-md">
                  {user ? getInitials(user.name) : 'U'}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col items-start flex-1 truncate">
                <span className="text-sm font-medium leading-none">{user?.name || 'Loading...'}</span>
                <span className="text-xs text-muted-foreground mt-1 truncate w-full text-left">{user?.email}</span>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56" sideOffset={8}>
            <DropdownMenuItem asChild>
              <Link href="/dashboard" className="cursor-pointer flex items-center">
                <LayoutDashboard className="mr-2 h-4 w-4" />
                <span>Dashboard</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => logout()} 
              className="text-destructive focus:text-destructive cursor-pointer"
            >
              <LogOut className="mr-2 h-4 w-4" />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
