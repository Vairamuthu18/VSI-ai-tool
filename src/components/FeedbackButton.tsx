"use client";

import { MessageSquarePlus } from "lucide-react";
import { useFeedback } from "@/contexts/FeedbackContext";

export default function FeedbackButton() {
  const { openFeedback } = useFeedback();

  return (
    <button
      onClick={openFeedback}
      aria-label="Send feedback"
      className="fixed bottom-6 left-6 md:left-72 z-40 group inline-flex items-center gap-2 rounded-full bg-card border border-gray-300 pl-3 pr-4 py-2.5 text-gray-700 shadow-lg hover:shadow-xl hover:border-amber-400 hover:text-amber-700 hover:-translate-y-0.5 transition-all"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-amber-700 group-hover:bg-amber-500 group-hover:text-white transition-colors">
        <MessageSquarePlus size={15} strokeWidth={2.25} />
      </span>
      <span className="text-sm font-semibold whitespace-nowrap">Feedback</span>
    </button>
  );
}
