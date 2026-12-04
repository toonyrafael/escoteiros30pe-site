import { useId, type ComponentProps } from "react";

export const fieldStyles =
  "w-full px-4 py-2.5 rounded-xl bg-black-2 border border-zinc-800 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-main [&:user-invalid]:border-red-400";

export const labelStyles = "block text-xs font-semibold text-zinc-400 mb-1.5";

interface AdminFieldProps extends Omit<ComponentProps<"input">, "className"> {
  label: string;
  hint?: string;
  /** Classe do wrapper (a do input é sempre a mesma). */
  className?: string;
}

export function AdminField({
  label,
  hint,
  className,
  id,
  ...inputProps
}: AdminFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = hint ? `${fieldId}-hint` : undefined;

  return (
    <div className={className}>
      <label htmlFor={fieldId} className={labelStyles}>
        {label}
      </label>
      <input
        id={fieldId}
        aria-describedby={hintId}
        className={fieldStyles}
        {...inputProps}
      />
      {hint && (
        <p id={hintId} className="text-xs text-zinc-500 mt-1.5">
          {hint}
        </p>
      )}
    </div>
  );
}