import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";

const button = cva(
  "inline-flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        primary: "bg-main hover:bg-main-2 text-white",
        secondary:
          "bg-zinc-900 hover:bg-zinc-800 border border-main-2/40 text-main-2",
        danger:
          "bg-zinc-900 hover:bg-red-400/20 border border-zinc-800 hover:border-red-400/40 text-zinc-300 hover:text-red-400",
      },
      size: {
        md: "px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider",
        sm: "px-3 py-1.5 rounded-lg text-xs font-semibold",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

type AdminButtonProps = Omit<ComponentProps<"button">, "className"> &
  VariantProps<typeof button>;

export function AdminButton({ variant, size, ...props }: AdminButtonProps) {
  return <button {...props} className={button({ variant, size })} />;
}