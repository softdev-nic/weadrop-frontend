import React from "react";

// status: "done" | "active" | "pending"
const TrackProgressItem = ({ icon, title, subtitle, status = "pending", stepNumber }) => {
  const circleStyles = {
    done: "bg-linear-to-br from-indigo-500 to-cyan-400 text-white shadow-lg shadow-blue-500/30",
    active:
      "bg-white text-blue-600 ring-4 ring-blue-500/25 border-2 border-blue-500 shadow-lg shadow-blue-500/20 scale-110",
    pending: "bg-gray-100 text-gray-400 border-2 border-gray-200",
  };

  const titleStyles = {
    done: "text-gray-800",
    active: "text-blue-600 font-semibold",
    pending: "text-gray-400",
  };

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative">
        {status === "active" && (
          <span className="absolute inset-0 animate-ping rounded-full bg-blue-400/40" />
        )}
        <div
          className={`relative z-10 flex size-12 items-center justify-center rounded-full text-lg transition-all duration-500 ${circleStyles[status]}`}
        >
          {status === "done" ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-5"
              aria-hidden="true"
            >
              <path d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <span aria-hidden="true">{icon}</span>
          )}
        </div>
      </div>

      <div className="mt-3 space-y-0.5">
        <p className="text-[11px] font-medium uppercase tracking-wider text-gray-400">
          Step {stepNumber}
        </p>
        <p className={`text-sm transition-colors duration-300 ${titleStyles[status]}`}>
          {title}
        </p>
        {subtitle && <p className="text-xs text-gray-400">{subtitle}</p>}
      </div>
    </div>
  );
};

export default TrackProgressItem;
