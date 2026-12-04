import type { ComponentProps } from "react";
import type { IconType } from "react-icons";
import { cva } from "class-variance-authority";

const navButton = cva(
  "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition cursor-pointer",
  {
    variants: {
      active: {
        true: "bg-main text-white font-bold",
        false: "text-zinc-400 hover:bg-zinc-900 hover:text-white font-semibold",
      },
    },
    defaultVariants: { active: false },
  }
);

interface AdminNavButtonProps
  extends Omit<ComponentProps<"button">, "children" | "className"> {
  active: boolean;
  label: string;
  Icon: IconType;
}

export function AdminNavButton({
  active,
  label,
  Icon,
  ...props
}: AdminNavButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      {...props}
      className={navButton({ active })}
    >
      <Icon size={16} aria-hidden="true" />
      {label}
    </button>
  );
}