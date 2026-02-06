import React from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const DashboardLayout: React.FC<{
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  children: React.ReactNode;
}> = ({ sidebarCollapsed, onToggleSidebar, children }) => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar onToggleSidebar={onToggleSidebar} />
      <div className="flex pt-16">
        <Sidebar collapsed={sidebarCollapsed} />
        <main
          className={`flex-1 px-6 py-6 transition-all ${
            sidebarCollapsed ? "ml-20" : "ml-64"
          }`}
        >
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
