import React from "react";

const Tooltip: React.FC<{ message?: string; children: React.ReactNode }> = ({
  message,
  children,
}) => {
  return (
    <span className="group relative inline-flex">
      {children}
      {message && (
        <span
          className="pointer-events-none absolute -top-9 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-xs text-white shadow group-hover:block"
          role="tooltip"
        >
          {message}
        </span>
      )}
    </span>
  );
};

export default Tooltip;
