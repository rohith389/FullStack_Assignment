import React, { useState } from "react";

const ConfirmationBody: React.FC<{
  projectName: string;
  onConfirm: () => void;
}> = ({ projectName, onConfirm }) => {
  const [acknowledged, setAcknowledged] = useState(false);
  const [typedName, setTypedName] = useState("");

  const canConfirm = acknowledged && typedName === "CONFIRM";

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-700">
        You are marking <span className="font-semibold">{projectName}</span> as
        completed. This action is logged and cannot be undone.
      </p>
      <label className="flex items-center gap-2 text-sm text-slate-600">
        <input
          type="checkbox"
          className="rounded border-slate-300"
          checked={acknowledged}
          onChange={(e) => setAcknowledged(e.target.checked)}
        />
        I understand the impact of this change.
      </label>
      <div>
        <label className="block text-xs font-medium text-slate-600">
          Type CONFIRM to proceed
        </label>
        <input
          value={typedName}
          onChange={(e) => setTypedName(e.target.value.toUpperCase())}
          className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
        />
      </div>
      <div className="flex justify-end gap-2">
        <button
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
          onClick={onConfirm}
          disabled={!canConfirm}
        >
          Confirm Completion
        </button>
      </div>
    </div>
  );
};

export default ConfirmationBody;
