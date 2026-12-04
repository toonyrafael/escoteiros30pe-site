import { format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import { textosAtividades } from "@/config/site";

export function formatPhotoCount(count: number) {
  const { nenhuma, uma, varias } = textosAtividades.fotos;
  if (count === 0) return nenhuma;
  if (count === 1) return uma;
  return `${count} ${varias}`;
}

export function formatShortMonthDay(dateIso: string) {
  const date = parseISO(dateIso);
  const month = format(date, "MMM", { locale: ptBR }).replace(".", "");
  const weekday = format(date, "EEE", { locale: ptBR }).replace(".", "");
  return `${month} · ${weekday}`;
}

export function formatFullDate(dateIso: string) {
  return format(parseISO(dateIso), "EEEE, d 'de' MMMM 'de' yyyy", { locale: ptBR });
}
