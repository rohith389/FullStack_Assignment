import React from "react";
import type { Project } from "../data/mock";
import StatusBadge from "./StatusBadge";
import Tooltip from "./Tooltip";

const ProjectCard: React.FC<{
  project: Project;
  primaryActionLabel: string;
  secondaryActionLabel: string;
  showActions?: boolean;
  restrictedActions?: boolean;
}> = ({
  project,
  primaryActionLabel,
  secondaryActionLabel,
  showActions,
  restrictedActions,
}) => {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-sm font-semibold">{project.name}</h3>
          <p className="text-xs text-slate-500">Deadline: {project.deadline}</p>
        </div>
        <StatusBadge status={project.status} />
      </div>

      {showActions && (
        <div className="mt-4 flex flex-wrap gap-2">
          <PermissionButton
            label={primaryActionLabel}
            disabled={restrictedActions}
          />
          <PermissionButton
            label={secondaryActionLabel}
            disabled={restrictedActions}
          />
        </div>
      )}
    </div>
  );
};

const PermissionButton: React.FC<{ label: string; disabled?: boolean }> = ({
  label,
  disabled,
}) => {
  return (
    <Tooltip
      message={
        disabled
          ? "Action restricted for your role. Contact an administrator."
          : undefined
      }
    >
      <button
        className={`rounded-md px-3 py-1.5 text-xs font-semibold focus:outline-none focus:ring-2 ${
          disabled
            ? "cursor-not-allowed bg-slate-100 text-slate-400"
            : "border border-slate-200 text-slate-700 hover:bg-slate-100 focus:ring-slate-400"
        }`}
        disabled={disabled}
      >
        {label}
      </button>
    </Tooltip>
  );
};

export default ProjectCard;
