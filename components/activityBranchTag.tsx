import { cva, type VariantProps } from "class-variance-authority";
import { getBranchName, type BranchId } from "@/utils/Branches";

const branchTag = cva("inline-flex items-center font-bold rounded-full", {
  variants: {
    branch: {
      lobinho: "bg-lobinho text-zinc-950",
      escoteiro: "bg-escoteiro text-white",
      senior: "bg-senior text-white",
      pioneiro: "bg-pioneiro text-white",
    },
    size: {
      sm: "text-[11px] px-2.5 py-0.5",
      md: "text-xs px-3 py-1",
    },
  },
  defaultVariants: { size: "md" },
});

interface ActivityBranchTagProps extends Pick<VariantProps<typeof branchTag>, "size"> {
  branch: BranchId;
}

export function ActivityBranchTag({ branch, size }: ActivityBranchTagProps) {
  return <span className={branchTag({ branch, size })}>{getBranchName(branch)}</span>;
}
