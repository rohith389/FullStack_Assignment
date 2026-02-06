import React from "react";
import { currentRole, roleLabels } from "../data/mock";

const Navbar: React.FC<{ onToggleSidebar: () => void }> = ({
  onToggleSidebar,
}) => {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <button
            className="rounded-md border border-slate-200 px-2 py-1 text-sm text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-400"
            onClick={onToggleSidebar}
            aria-label="Toggle navigation"
          >
            ☰
          </button>
          <div className="flex flex-col leading-none">
            <span className="text-base font-semibold tracking-wide">
              PixelForge Nexus
            </span>
            <span className="text-xs text-slate-500">
              Internal Operations Console
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-sm font-medium">Avery Quinn</div>
            <div className="text-xs text-slate-500">
              {roleLabels[currentRole]}
            </div>
          </div>
          <button className="rounded-md border border-slate-200 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-400">
            User Menu
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
