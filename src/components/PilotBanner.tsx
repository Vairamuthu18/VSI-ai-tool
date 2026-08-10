"use client";

import { useFeedback } from "@/contexts/FeedbackContext";

export default function PilotBanner() {
  const { openFeedback } = useFeedback();

  return (
    <div className="bg-amber-50 border-b border-amber-200 px-4 sm:px-8 py-2.5">
      <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">
        <span className="inline-block rounded-full bg-amber-500 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 mr-2 align-middle">
          Pilot
        </span>
        Thanks for testing SearchIntel. Please try every feature — generate briefs, run citation analyses, ship tasks — and send feedback via the{" "}
        <button
          type="button"
          onClick={openFeedback}
          className="font-bold text-amber-800 underline underline-offset-2 decoration-amber-500/60 hover:text-amber-900 hover:decoration-amber-700 transition-colors cursor-pointer"
          aria-label="Open feedback form"
        >
          Feedback
        </button>{" "}
        button.
      </p>
    </div>
  );
}
