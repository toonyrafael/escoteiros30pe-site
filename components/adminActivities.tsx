import { AdminActivityForm } from "@/components/adminActivityForm";
import { AdminActivityRow } from "@/components/adminActivityRow";
import type { Activity } from "@/utils/Activities";
 
export function AdminActivities({ activities }: { activities: Activity[] }) {
  return (
    <section aria-labelledby="activities-title" className="mx-auto w-full max-w-5xl space-y-4">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-main-2">Agenda</span>
        <h2
          id="activities-title"
          className="text-xl sm:text-2xl font-bold text-white mt-1"
        >
          Atividades do Grupo
        </h2>
        <p className="text-sm text-zinc-400 mt-1">
          O que for publicado aqui aparece na página pública de atividades, só para leitura. Use a
          conversa para gerar avisos de WhatsApp, SMS ou e-mail.
        </p>
      </div>
 
      <AdminActivityForm />
 
      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 space-y-3">
        <h3 className="text-base font-bold text-white">Publicadas ({activities.length})</h3>
 
        {activities.length === 0 ? (
          <p className="text-sm text-zinc-400">Nenhuma atividade publicada ainda.</p>
        ) : (
          <ul className="flex flex-col gap-2.5">
            {activities.map((activity) => (
              <AdminActivityRow key={activity.id} activity={activity} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
 