import { useId, type ComponentProps } from "react";
import { fieldStyles, labelStyles } from "@/components/adminField";

interface AdminTextareaProps extends Omit<ComponentProps<"textarea">, "className"> {
  label: string;
  hint?: string;
}

export function AdminTextarea({ label, hint, id, ...textareaProps }: AdminTextareaProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = hint ? `${fieldId}-hint` : undefined;

  return (
    <div>
      <label htmlFor={fieldId} className={labelStyles}>
        {label}
      </label>
      <textarea
        id={fieldId}
        aria-describedby={hintId}
        rows={4}
        className={`${fieldStyles} resize-y leading-relaxed`}
        {...textareaProps}
      />
      {hint && (
        <p id={hintId} className="text-xs text-zinc-500 mt-1.5">
          {hint}
        </p>
      )}
    </div>
  );
}