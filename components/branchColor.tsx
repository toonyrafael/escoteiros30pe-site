import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

export const branchColor = cva("text-white", {
  variants: {
    ramo: {
      lobinho: "bg-lobinho",
      escoteiro: "bg-escoteiro",
      senior: "bg-senior",
      pioneiro: "bg-pioneiro",
    },
  },
  defaultVariants: { ramo: "escoteiro" },
});

export type BranchVariant = NonNullable<VariantProps<typeof branchColor>["ramo"]>;

type BranchColorProps = ComponentProps<"div"> & { ramo: BranchVariant };

export function BranchColor({ ramo, className, ...props }: BranchColorProps) {
  return <div className={`${branchColor({ ramo })} ${className ?? ""}`} {...props} />;
}