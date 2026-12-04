import { cva } from "class-variance-authority";

const branchOption = cva(
  "inline-flex items-center px-3.5 py-2 rounded-xl border text-sm font-semibold cursor-pointer transition select-none has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-main",
  {
    variants: {
      selected: {
        true: "bg-main/15 border-main text-white",
        false: "bg-black-2 border-zinc-800 text-zinc-400 hover:border-zinc-600",
      },
    },
  }
);

interface AdminBranchOptionProps {
  name: string;
  value: string;
  label: string;
  selected: boolean;
  onToggle: () => void;
}

export function AdminBranchOption({ name, value, label, selected, onToggle }: AdminBranchOptionProps) {
  return (
    <label className={branchOption({ selected })}>
      <input
        type="checkbox"
        name={name}
        value={value}
        checked={selected}
        onChange={onToggle}
        className="sr-only"
      />
      {label}
    </label>
  );
}
