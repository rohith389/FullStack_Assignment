import React from "react";
import type { ProjectStatus } from "../data/mock";

const StatusBadge: React.FC<{ status: ProjectStatus }> = ({ status }) => {
  const color =
    status === "Active"
      ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
      : status === "Completed"
      ? "bg-slate-100 text-slate-700 ring-slate-200"
      : "bg-amber-50 text-amber-700 ring-amber-200";

  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ${color}`}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
