import React from "react";

// Gradient progress rail with a soft glow on the filled part.
const TrackTransitionElement = ({ progress, className = "" }) => {
  const safeProgress = Math.min(100, Math.max(0, Number(progress) || 0));

  return (
    <div
      className={`relative h-1.5 w-full overflow-hidden rounded-full bg-gray-200 ${className}`}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(safeProgress)}
    >
      <div
        className="h-full rounded-full bg-linear-to-r from-indigo-500 via-blue-500 to-cyan-400 shadow-[0_0_12px_rgba(59,130,246,0.6)] transition-[width] duration-700 ease-out"
        style={{ width: `${safeProgress}%` }}
      />
    </div>
  );
};

export default TrackTransitionElement;
