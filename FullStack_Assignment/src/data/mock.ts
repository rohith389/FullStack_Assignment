export type Role = "admin" | "lead" | "developer";
export type ProjectStatus = "Active" | "Completed" | "Restricted";

export type Project = {
  id: string;
  name: string;
  deadline: string;
  status: ProjectStatus;
  leadId?: string;
  developerIds?: string[];
};

export type User = {
  id: string;
  name: string;
  role: Role;
  email: string;
};

export const currentRole: Role = "admin"; // easily changeable

export const mockProjects: Project[] = [
  {
    id: "p1",
    name: "Onyx Renderer Upgrade",
    deadline: "2026-03-18",
    status: "Active",
    leadId: "u2",
    developerIds: ["u3", "u4"],
  },
  {
    id: "p2",
    name: "Neon Shader Pipeline",
    deadline: "2026-02-27",
    status: "Restricted",
    leadId: "u2",
    developerIds: ["u3"],
  },
  {
    id: "p3",
    name: "Atlas Asset Sync",
    deadline: "2026-01-30",
    status: "Completed",
    leadId: "u5",
    developerIds: ["u4"],
  },
];

export const mockUsers: User[] = [
  { id: "u1", name: "Avery Quinn", role: "admin", email: "avery@company.io" },
  { id: "u2", name: "Rohit Das", role: "lead", email: "rohit@company.io" },
  { id: "u3", name: "Priya Shah", role: "developer", email: "priya@company.io" },
  { id: "u4", name: "Liam Chen", role: "developer", email: "liam@company.io" },
  { id: "u5", name: "Nina Lopez", role: "lead", email: "nina@company.io" },
];

export const roleLabels: Record<Role, string> = {
  admin: "Administrator",
  lead: "Project Lead",
  developer: "Developer",
};
