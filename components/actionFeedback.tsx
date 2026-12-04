import { FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";
import { cva } from "class-variance-authority";

export type ActionState = { success?: string; error?: string } | null;

const feedback = cva("text-xs font-semibold flex items-start gap-2", {
  variants: {
    tone: {
      success: "text-emerald-400",
      error: "text-red-400",
    },
  },
});

export function ActionFeedback({ state }: { state: ActionState }) {
  return (
    <div aria-live="polite">
      {state?.success && (
        <p className={feedback({ tone: "success" })}>
          <FaCheckCircle className="mt-0.5 shrink-0" aria-hidden="true" />
          {state.success}
        </p>
      )}
      {state?.error && (
        <p role="alert" className={feedback({ tone: "error" })}>
          <FaExclamationTriangle className="mt-0.5 shrink-0" aria-hidden="true" />
          {state.error}
        </p>
      )}
    </div>
  );
}