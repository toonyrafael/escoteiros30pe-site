import {
  AdminContentGroup,
  type ContentGroupData,
} from "@/components/adminContentGroup";

interface AdminContentProps {
  groups: ContentGroupData[];
  overrides: Record<string, string>;
}

export function AdminContent({ groups, overrides }: AdminContentProps) {
  return (
    <section aria-labelledby="content-title" className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-main-2">
          Conteúdo
        </span>
        <h2
          id="content-title"
          className="text-2xl sm:text-3xl font-extrabold text-white mt-1"
        >
          Textos das Páginas
        </h2>
        <p className="text-sm text-zinc-400 mt-1">
          Edite os textos de cada página do site. Ao salvar, a mudança aparece
          para os visitantes na hora.
        </p>
      </div>

      {groups.map((group) => (
        <AdminContentGroup key={group.id} group={group} overrides={overrides} />
      ))}
    </section>
  );
}