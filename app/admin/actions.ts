"use server";

import { clerkClient } from "@clerk/nextjs/server";
import { revalidatePath, updateTag } from "next/cache";
import fs from "node:fs/promises";
import path from "node:path";
import { getAdminSession } from "@/utils/Admin";
import {
  SITE_SETTINGS_TAG,
  validateSiteSettings,
  writeSiteSettings,
  type SiteSettings,
} from "@/utils/Settings";
import type { ActionState } from "@/components/actionFeedback";

import { gruposConteudo, variaveisAmbiente } from "@/config/site";
import {
  SITE_CONTENT_TAG,
  loadContentFile,
  writeContentOverrides,
} from "@/utils/Content";

const MAX_CONTENT_LENGTH = 3000;

export async function saveContentAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const session = await getAdminSession();
  if (!session.authorized) {
    return { error: "Acesso negado. Sua conta não tem permissão administrativa." };
  }

  const group = gruposConteudo.find((item) => item.id === String(formData.get("grupo") ?? ""));
  if (!group) return { error: "Grupo de conteúdo inválido." };

  const overrides = await loadContentFile();

  for (const field of group.campos) {
    const value = String(formData.get(field.chave) ?? "").replace(/\r\n/g, "\n").trim();

    if (value.length > MAX_CONTENT_LENGTH) {
      return { error: `"${field.rotulo}" passou de ${MAX_CONTENT_LENGTH} caracteres.` };
    }

    if (!value || value === field.padrao.trim()) {
      delete overrides[field.chave];
    } else {
      overrides[field.chave] = value;
    }
  }

  try {
    await writeContentOverrides(overrides);
  } catch {
    return { error: "Falha ao gravar data/site-content.json no servidor." };
  }

  updateTag(SITE_CONTENT_TAG);
  revalidatePath("/", "layout");

  return { success: `"${group.titulo}" salvo. As páginas já mostram o novo texto.` };
}

const ENV_PATH = path.join(process.cwd(), ".env.local");

export async function saveSiteSettingsAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const session = await getAdminSession();
  if (!session.authorized) {
    return { error: "Acesso negado. Sua conta não tem permissão administrativa." };
  }

  const text = (name: string) => String(formData.get(name) ?? "").trim();

  const settings: SiteSettings = {
    nomeGrupo: text("nomeGrupo"),
    lema: text("lema"),
    horarioReuniao: text("horarioReuniao"),
    endereco: text("endereco"),
    whatsappNumero: text("whatsappNumero").replace(/\D/g, ""),
    instagramUrl: text("instagramUrl"),
  };

  const validationError = validateSiteSettings(settings);
  if (validationError) return { error: validationError };

  try {
    await writeSiteSettings(settings);
  } catch {
    return { error: "Falha ao gravar data/site-config.json no servidor." };
  }

  updateTag(SITE_SETTINGS_TAG);
  revalidatePath("/", "layout");

  return { success: "Configurações do site salvas e aplicadas com sucesso." };
}

export async function addAdminAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const session = await getAdminSession();
  if (!session.authorized) {
    return { error: "Não autorizado." };
  }

  const email = String(formData.get("newEmail") ?? "")
    .trim()
    .toLowerCase();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Informe um endereço de e-mail válido." };
  }

  try {
    const client = await clerkClient();

    const existing = await client.users.getUserList({ emailAddress: [email] });

    if (existing.data.length > 0) {
      const target = existing.data[0];

      if (target.publicMetadata?.role === "admin") {
        return { error: `O e-mail ${email} já possui permissão de administrador.` };
      }

      await client.users.updateUserMetadata(target.id, {
        publicMetadata: { ...target.publicMetadata, role: "admin" },
      });

      revalidatePath("/admin");
      return { success: `Permissão de administrador ativada imediatamente para ${email}.` };
    }

    await client.invitations.createInvitation({
      emailAddress: email,
      publicMetadata: { role: "admin" },
      ignoreExisting: true,
    });

    revalidatePath("/admin");
    return {
      success: `Convite enviado para ${email}. Assim que aceitar e criar a senha, terá acesso ao painel.`,
    };
  } catch (err) {
    console.error("Erro ao cadastrar admin no Clerk:", err);
    return { error: "Não foi possível cadastrar o administrador no Clerk. Tente novamente." };
  }
}

export async function removeAdminAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const session = await getAdminSession();
  if (!session.authorized) {
    return { error: "Não autorizado." };
  }

  const id = String(formData.get("id") ?? "").trim();
  const status = String(formData.get("status") ?? "").trim();

  if (!id) {
    return { error: "Registro inválido." };
  }

  if (status === "active" && id === session.userId) {
    return { error: "Você não pode remover o seu próprio acesso de administrador." };
  }

  try {
    const client = await clerkClient();

    if (status === "pending") {
      await client.invitations.revokeInvitation(id);
      revalidatePath("/admin");
      return { success: "Convite pendente cancelado." };
    }

    const user = await client.users.getUser(id);
    await client.users.updateUserMetadata(id, {
      publicMetadata: { ...user.publicMetadata, role: null },
    });

    revalidatePath("/admin");
    return { success: "Permissão de administrador removida com sucesso." };
  } catch (err) {
    console.error("Erro ao remover admin:", err);
    return { error: "Falha ao remover acesso." };
  }
}

export async function updateEnvVariableAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const session = await getAdminSession();
  if (!session.authorized) {
    return { error: "Não autorizado." };
  }

  const key = String(formData.get("key") ?? "").trim();
  const value = String(formData.get("newValue") ?? "").trim();
  const confirmation = String(formData.get("confirmation") ?? "").trim();

  if (!variaveisAmbiente.some((item) => item.chave === key)) {
    return { error: "Variável não permitida para edição pelo portal." };
  }

  if (!value) {
    return { error: "Digite o novo valor da credencial." };
  }

  if (value !== confirmation) {
    return { error: "Os valores digitados não coincidem. Verifique antes de sobrescrever." };
  }

  if (/[\s"'`\\#$]/.test(value)) {
    return {
      error:
        "O valor não pode ter espaços, aspas, #, $ ou barra invertida. Se a credencial precisar deles, edite o .env.local direto no servidor.",
    };
  }

  try {
    let content = "";
    try {
      content = await fs.readFile(ENV_PATH, "utf-8");
    } catch {
      content = "";
    }

    const pattern = new RegExp(`^${key}=.*$`, "m");
    const line = `${key}=${value}`;

    if (pattern.test(content)) {
      content = content.replace(pattern, () => line);
    } else {
      const separator = content.length > 0 && !content.endsWith("\n") ? "\n" : "";
      content = `${content}${separator}${line}\n`;
    }

    await fs.writeFile(ENV_PATH, content, { encoding: "utf-8", mode: 0o600 });
    process.env[key] = value;

    revalidatePath("/admin");

    return {
      success: `Variável ${key} salva no .env.local (valor mantido oculto). Reinicie o app para valer em todo o servidor; chaves NEXT_PUBLIC_ só valem após um novo deploy.`,
    };
  } catch {
    return {
      error: "Não foi possível gravar em .env.local. Verifique as permissões do arquivo no servidor.",
    };
  }
}