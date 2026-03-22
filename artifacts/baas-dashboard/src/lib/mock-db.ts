import { v4 as uuidv4 } from 'uuid';
import { subDays, subHours } from 'date-fns';

// ---------------------------------------------------------
// Mock Database Implementation (since no backend exists)
// ---------------------------------------------------------

export type User = {
  id: string;
  email: string;
  name: string;
};

export type Project = {
  id: string;
  name: string;
  region: string;
  environment: 'production' | 'staging';
  createdAt: string;
  status: 'active' | 'provisioning' | 'paused';
  apiKey: string;
};

export type DbTable = {
  id: string;
  projectId: string;
  name: string;
  columns: { name: string; type: string }[];
  rows: Record<string, any>[];
};

const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-123',
    name: 'E-commerce API',
    region: 'us-east-1',
    environment: 'production',
    createdAt: subDays(new Date(), 45).toISOString(),
    status: 'active',
    apiKey: 'baas_prod_8f92a4b8c9d0e1f2a3b4c5d6e7f8a9b0'
  },
  {
    id: 'proj-456',
    name: 'Mobile App Staging',
    region: 'eu-west-1',
    environment: 'staging',
    createdAt: subDays(new Date(), 12).toISOString(),
    status: 'active',
    apiKey: 'baas_test_1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d'
  }
];

const INITIAL_TABLES: DbTable[] = [
  {
    id: 'table-1',
    projectId: 'proj-123',
    name: 'users',
    columns: [
      { name: 'id', type: 'uuid' },
      { name: 'email', type: 'string' },
      { name: 'role', type: 'string' },
      { name: 'created_at', type: 'timestamp' }
    ],
    rows: [
      { id: uuidv4(), email: 'admin@example.com', role: 'admin', created_at: subDays(new Date(), 40).toISOString() },
      { id: uuidv4(), email: 'customer@example.com', role: 'user', created_at: subDays(new Date(), 2).toISOString() },
    ]
  },
  {
    id: 'table-2',
    projectId: 'proj-123',
    name: 'products',
    columns: [
      { name: 'id', type: 'uuid' },
      { name: 'name', type: 'string' },
      { name: 'price', type: 'number' },
      { name: 'in_stock', type: 'boolean' }
    ],
    rows: [
      { id: uuidv4(), name: 'Mechanical Keyboard', price: 149.99, in_stock: true },
      { id: uuidv4(), name: 'Wireless Mouse', price: 79.50, in_stock: false },
    ]
  }
];

class MockDB {
  private get<T>(key: string, initial: T): T {
    const stored = localStorage.getItem(`mockdb_${key}`);
    return stored ? JSON.parse(stored) : initial;
  }

  private set<T>(key: string, value: T) {
    localStorage.setItem(`mockdb_${key}`, JSON.stringify(value));
  }

  // --- Auth ---
  getUser(): User | null {
    return this.get<User | null>('user', null);
  }
  
  login(email: string, name: string = 'Demo User') {
    const user = { id: uuidv4(), email, name };
    this.set('user', user);
    return user;
  }

  logout() {
    localStorage.removeItem('mockdb_user');
  }

  // --- Projects ---
  getProjects(): Project[] {
    return this.get<Project[]>('projects', INITIAL_PROJECTS);
  }

  getProject(id: string): Project | null {
    return this.getProjects().find(p => p.id === id) || null;
  }

  createProject(data: Partial<Project>): Project {
    const projects = this.getProjects();
    const newProject: Project = {
      id: `proj-${uuidv4().substring(0, 8)}`,
      name: data.name || 'Untitled',
      region: data.region || 'us-east-1',
      environment: data.environment || 'development',
      createdAt: new Date().toISOString(),
      status: 'provisioning',
      apiKey: `baas_test_${uuidv4().replace(/-/g, '')}`,
    };
    this.set('projects', [newProject, ...projects]);
    
    // Auto-activate after a delay (simulated)
    setTimeout(() => {
      const current = this.getProjects();
      const updated = current.map(p => p.id === newProject.id ? { ...p, status: 'active' as const } : p);
      this.set('projects', updated);
    }, 5000);
    
    return newProject;
  }

  updateProject(id: string, updates: Partial<Project>): Project {
    const projects = this.getProjects();
    const index = projects.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Project not found');
    projects[index] = { ...projects[index], ...updates };
    this.set('projects', projects);
    return projects[index];
  }

  deleteProject(id: string) {
    const projects = this.getProjects();
    this.set('projects', projects.filter(p => p.id !== id));
  }

  // --- Database Tables ---
  getTables(projectId: string): DbTable[] {
    const tables = this.get<DbTable[]>('tables', INITIAL_TABLES);
    return tables.filter(t => t.projectId === projectId);
  }

  addTableRow(tableId: string, row: Record<string, any>) {
    const tables = this.get<DbTable[]>('tables', INITIAL_TABLES);
    const table = tables.find(t => t.id === tableId);
    if (!table) throw new Error('Table not found');
    
    table.rows = [{ id: uuidv4(), ...row }, ...table.rows];
    this.set('tables', tables);
  }

  deleteTableRow(tableId: string, rowId: string) {
    const tables = this.get<DbTable[]>('tables', INITIAL_TABLES);
    const table = tables.find(t => t.id === tableId);
    if (!table) throw new Error('Table not found');
    
    table.rows = table.rows.filter(r => r.id !== rowId);
    this.set('tables', tables);
  }

  // --- Logs & Analytics (Dynamic generation) ---
  getLogs(projectId: string) {
    // Generate some deterministic but realistic looking logs
    const endpoints = ['/v1/auth/user', '/v1/data/users', '/v1/data/products', '/v1/functions/invoke'];
    const methods = ['GET', 'POST', 'PATCH', 'DELETE'];
    const statuses = [200, 200, 200, 201, 204, 400, 401, 403, 500];
    
    const logs = [];
    let now = new Date();
    
    for (let i = 0; i < 50; i++) {
      logs.push({
        id: uuidv4(),
        timestamp: subHours(now, i * 0.5).toISOString(),
        method: methods[Math.floor(Math.random() * methods.length)],
        endpoint: endpoints[Math.floor(Math.random() * endpoints.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        latencyMs: Math.floor(Math.random() * 300) + 20
      });
    }
    return logs;
  }
}

export const mockDb = new MockDB();
export const simulateLatency = (ms: number = 600) => new Promise(resolve => setTimeout(resolve, ms));
