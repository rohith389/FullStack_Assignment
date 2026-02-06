import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar: React.FC<{ collapsed: boolean }> = ({ collapsed }) => {
  return (
    <aside
      className={`fixed left-0 top-16 h-[calc(100vh-4rem)] border-r border-slate-200 bg-white transition-all ${
        collapsed ? "w-20" : "w-64"
      }`}
      aria-label="Primary"
    >
      <nav className="flex h-full flex-col gap-2 p-3">
        <SidebarLink to="/" label="Dashboard" collapsed={collapsed} />
        <SidebarLink to="/" label="Projects" collapsed={collapsed} />
        <SidebarLink to="/" label="Users" collapsed={collapsed} />
        <SidebarLink to="/" label="Audit" collapsed={collapsed} />
        <div className="mt-auto border-t border-slate-200 pt-3">
          <SidebarLink to="/" label="Settings" collapsed={collapsed} />
        </div>
      </nav>
    </aside>
  );
};

const SidebarLink: React.FC<{
  to: string;
  label: string;
  collapsed: boolean;
}> = ({ to, label, collapsed }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium ${
          isActive
            ? "bg-slate-100 text-slate-900"
            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
        }`
      }
    >
      <span className="h-2.5 w-2.5 rounded-full bg-slate-400" aria-hidden />
      {!collapsed && <span>{label}</span>}
    </NavLink>
  );
};

export default Sidebar;
