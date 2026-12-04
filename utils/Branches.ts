import { ramosDescricao } from "@/config/site";

export const BRANCH_IDS = ["lobinho", "escoteiro", "senior", "pioneiro"] as const;

export type BranchId = (typeof BRANCH_IDS)[number];

export function isBranchId(value: unknown): value is BranchId {
  return BRANCH_IDS.some((id) => id === value);
}

export function getBranchName(id: BranchId) {
  return ramosDescricao.find((item) => String(item.ramo) === id)?.nome ?? id;
}
