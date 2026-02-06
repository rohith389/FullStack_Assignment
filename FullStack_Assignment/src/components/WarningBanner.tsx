import React from "react";

const WarningBanner: React.FC<{ title: string; message: string }> = ({
  title,
  message,
}) => (
  <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-900">
    <div className="text-sm font-semibold">{title}</div>
    <div className="text-sm">{message}</div>
  </div>
);

export default WarningBanner;
