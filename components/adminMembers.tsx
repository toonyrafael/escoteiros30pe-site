"use client";

import { useActionState } from "react";
import { FaTrashAlt, FaUserPlus } from "react-icons/fa";
import { cva } from "class-variance-authority";
import { addAdminAction, removeAdminAction } from "@/app/admin/actions";
import { ActionFeedback } from "@/components/actionFeedback";
import { AdminButton } from "@/components/adminButton";
import { AdminField } from "@/components/adminField";

export interface AdminMember {
  id: string;
  email: string;
  name: string;
  status: "active" | "pending";
  isCurrentUser: boolean;
}

const memberBadge = cva(
  "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase shrink-0",
  {
    variants: {
      tone: {
        active: "bg-emerald-400/15 text-emerald-400",
        pending: "bg-main/15 text-main",
        you: "bg-zinc-800 text-zinc-300",
      },
    },
  }
);

interface MemberRowProps {
  member: AdminMember;
  removeAction: (payload: FormData) => void;
  removing: boolean;
}

function MemberRow({ member, removeAction, removing }: MemberRowProps) {
  const isPending = member.status === "pending";

  return (
    <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-bold text-white truncate">{member.email}</p>
          <span className={memberBadge({ tone: isPending ? "pending" : "active" })}>
            {isPending ? "Convite Pendente" : "Ativo"}
          </span>
          {member.isCurrentUser && (
            <span className={memberBadge({ tone: "you" })}>Você</span>
          )}
        </div>
        <p className="text-xs text-zinc-400 truncate mt-0.5">{member.name}</p>
      </div>

      {!member.isCurrentUser && (
        <form action={removeAction}>
          <input type="hidden" name="id" value={member.id} />
          <input type="hidden" name="status" value={member.status} />
          <AdminButton
            type="submit"
            variant="danger"
            size="sm"
            disabled={removing}
            aria-label={`${isPending ? "Cancelar convite de" : "Remover"} ${member.email}`}
          >
            <FaTrashAlt size={11} aria-hidden="true" />
            {isPending ? "Cancelar convite" : "Remover"}
          </AdminButton>
        </form>
      )}
    </div>
  );
}

export function AdminMembers({ admins }: { admins: AdminMember[] }) {
  const [addState, addAction, adding] = useActionState(addAdminAction, null);
  const [removeState, removeAction, removing] = useActionState(removeAdminAction, null);

  return (
    <section aria-labelledby="members-title" className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-main-2">
          Controle de Acesso
        </span>
        <h2
          id="members-title"
          className="text-2xl sm:text-3xl font-extrabold text-white mt-1"
        >
          Administradores do Portal
        </h2>
        <p className="text-sm text-zinc-400 mt-1">
          Cadastre ou remova chefes autorizados diretamente pelo painel. Novos
          e-mails recebem um convite automático para criar a senha.
        </p>
      </div>

      <form
        action={addAction}
        className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-end gap-3">
          <AdminField
            className="flex-1"
            label="E-mail do novo administrador"
            type="email"
            name="newEmail"
            required
            placeholder="chefe@exemplo.com"
          />

          <AdminButton type="submit" disabled={adding}>
            <FaUserPlus aria-hidden="true" />
            {adding ? "Cadastrando..." : "Cadastrar Admin"}
          </AdminButton>
        </div>

        <ActionFeedback state={addState} />
      </form>

      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-white">
            Contas autorizadas ({admins.length})
          </h3>
          <ActionFeedback state={removeState} />
        </div>

        {admins.length === 0 ? (
          <p className="text-xs text-zinc-400">Nenhuma conta autorizada ainda.</p>
        ) : (
          <div className="divide-y divide-zinc-800">
            {admins.map((member) => (
              <MemberRow
                key={member.id}
                member={member}
                removeAction={removeAction}
                removing={removing}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}