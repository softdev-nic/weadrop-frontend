import React from "react";
import TrackProgressItem from "../components/TrackProgressItem";
import TrackTransitionElement from "../components/TrackTransitionElement";

/**
 * Modern horizontal stepper.
 * - progressItems: [{ icon, title, subtitle? }]
 * - currentStep: zero-based index of the step in progress.
 *   Use progressItems.length to mark everything complete.
 */
const TrackProgress = ({ progressItems = [], currentStep = 0 }) => {
  const total = progressItems.length;
  if (total === 0) return null;

  const step = Math.min(Math.max(currentStep, 0), total);
  const isComplete = step >= total;
  const railProgress = total > 1 ? (Math.min(step, total - 1) / (total - 1)) * 100 : 100;
  const percent = Math.round((step / total) * 100);

  // Rail spans from the center of the first circle to the center of the last.
  const edgeInset = `${100 / (total * 2)}%`;

  const getStatus = (index) =>
    index < step ? "done" : index === step ? "active" : "pending";

  return (
    <div className="w-full max-w-3xl rounded-3xl border border-gray-100 bg-white p-6 shadow-xl shadow-gray-200/60 sm:p-8">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
            {isComplete ? "Completed" : "Current status"}
          </p>
          <h2 className="mt-1 text-xl font-semibold text-gray-800">
            {isComplete ? "All steps done 🎉" : progressItems[step].title}
          </h2>
        </div>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-600">
          {percent}%
        </span>
      </div>

      <div className="relative">
        <div
          className="absolute top-6 -translate-y-1/2"
          style={{ left: edgeInset, right: edgeInset }}
        >
          <TrackTransitionElement progress={railProgress} />
        </div>

        <div
          className="relative grid"
          style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
        >
          {progressItems.map((item, index) => (
            <TrackProgressItem
              key={item.title ?? index}
              icon={item.icon}
              title={item.title}
              subtitle={item.subtitle}
              stepNumber={index + 1}
              status={getStatus(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrackProgress;
