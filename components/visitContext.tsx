"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { BranchVariant } from "@/components/branchColor";

export type Profile = "responsavel" | "jovem" | "voluntario";

interface VisitContextValue {
  profile: Profile;
  setProfile: (profile: Profile) => void;
  branch: BranchVariant;
  setBranch: (branch: BranchVariant) => void;
  chooseBranch: (branch: BranchVariant) => void;
  chooseVolunteer: () => void;
}

const VisitContext = createContext<VisitContextValue | null>(null);

function goToForm() {
  const form = document.getElementById("agendar-visita");
  if (!form) return;
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  form.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  document.getElementById("nome")?.focus({ preventScroll: true });
}

export function VisitProvider({
  children,
  defaultBranch,
}: {
  children: ReactNode;
  defaultBranch: BranchVariant;
}) {
  const [profile, setProfile] = useState<Profile>("responsavel");
  const [branch, setBranch] = useState<BranchVariant>(defaultBranch);

  function chooseBranch(next: BranchVariant) {
    setBranch(next);
    if (profile === "voluntario") setProfile("responsavel");
    goToForm();
  }

  function chooseVolunteer() {
    setProfile("voluntario");
    goToForm();
  }

  return (
    <VisitContext.Provider
      value={{ profile, setProfile, branch, setBranch, chooseBranch, chooseVolunteer }}
    >
      {children}
    </VisitContext.Provider>
  );
}

export function useVisit() {
  const context = useContext(VisitContext);
  if (!context) throw new Error("useVisit precisa estar dentro de VisitProvider");
  return context;
}