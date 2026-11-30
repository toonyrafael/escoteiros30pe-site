import { cacheLife } from "next/cache";

const FOUNDATION = { year: 2005, month: 5, day: 23 };

function todayInRecife() {
  const [year, month, day] = new Date()
    .toLocaleDateString("en-CA", { timeZone: "America/Recife" })
    .split("-")
    .map(Number);
  return { year, month, day };
}

export async function getGroupYears(): Promise<number> {
  "use cache";
  cacheLife("days");

  const today = todayInRecife();
  const hadAnniversary =
    today.month > FOUNDATION.month ||
    (today.month === FOUNDATION.month && today.day >= FOUNDATION.day);

  return today.year - FOUNDATION.year - (hadAnniversary ? 0 : 1);
}

export async function getCurrentYear(): Promise<number> {
  "use cache";
  cacheLife("days");

  return todayInRecife().year;
}