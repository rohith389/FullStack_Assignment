import React from "react";
import type { Project } from "../data/mock";
import StatusBadge from "./StatusBadge";

const ProjectTable: React.FC<{
  projects: Project[];
  onView: (id: string) => void;
  onMarkCompleted: (id: string) => void;
  emphasizeAdminActions?: boolean;
}> = ({ projects, onView, onMarkCompleted, emphasizeAdminActions }) => {
  return (
    <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 bg-slate-50">
          <tr>
            <th className="px-4 py-3 font-medium text-slate-600">Name</th>
            <th className="px-4 py-3 font-medium text-slate-600">Deadline</th>
            <th className="px-4 py-3 font-medium text-slate-600">Status</th>
            <th className="px-4 py-3 font-medium text-slate-600">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {projects.map((project) => (
            <tr key={project.id}>
              <td className="px-4 py-3 font-medium">{project.name}</td>
              <td className="px-4 py-3 text-slate-600">{project.deadline}</td>
              <td className="px-4 py-3">
                <StatusBadge status={project.status} />
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <button
                    className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-400"
                    onClick={() => onView(project.id)}
                  >
                    View
                  </button>
                  <button
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold focus:outline-none focus:ring-2 ${
                      emphasizeAdminActions
                        ? "bg-amber-600 text-white hover:bg-amber-500 focus:ring-amber-400"
                        : "border border-slate-200 text-slate-700 hover:bg-slate-100 focus:ring-slate-400"
                    }`}
                    onClick={() => onMarkCompleted(project.id)}
                  >
                    Mark Completed
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProjectTable;
