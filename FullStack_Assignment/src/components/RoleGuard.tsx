import React from "react";
import { roleLabels, type Role } from "../data/mock";

const RoleGuard: React.FC<{ role: Role }> = ({ role }) => {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-700">
      <span className="font-semibold">Role Context:</span> You are viewing this
      dashboard as <span className="font-semibold">{roleLabels[role]}</span>.
      Permissions are enforced via UI controls and tooltips for secure UX.
    </div>
  );
};

export default RoleGuard;
