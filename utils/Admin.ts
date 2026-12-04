import { auth, clerkClient, currentUser } from "@clerk/nextjs/server";
import { variaveisAmbiente } from "@/config/site";
import type { AdminMember } from "@/components/adminMembers";
import type { EnvStatusItem } from "@/components/adminEnvForm";

export interface AdminSession {
  authorized: boolean;
  userId: string;
  email: string;
  name: string;
}

interface UserWithEmails {
  emailAddresses: { id: string; emailAddress: string }[];
  primaryEmailAddressId: string | null;
}

function getPrimaryEmail(user: UserWithEmails | null | undefined) {
  if (!user) return "";
  return (
    user.emailAddresses.find((e) => e.id === user.primaryEmailAddressId)?.emailAddress ??
    user.emailAddresses[0]?.emailAddress ??
    ""
  );
}

export async function getAdminSession(): Promise<AdminSession> {
  const { userId } = await auth();
  if (!userId) {
    return { authorized: false, userId: "", email: "", name: "" };
  }

  const user = await currentUser();
  const email = getPrimaryEmail(user);
  const name = user?.fullName || user?.firstName || "Administrador";

  if (user?.publicMetadata?.role === "admin") {
    return { authorized: true, userId, email, name };
  }

  const client = await clerkClient();
  const users = await client.users.getUserList({ limit: 100 });
  const hasAnyAdmin = users.data.some((u) => u.publicMetadata?.role === "admin");

  if (!hasAnyAdmin && user) {
    await client.users.updateUserMetadata(userId, {
      publicMetadata: { ...user.publicMetadata, role: "admin" },
    });
    return { authorized: true, userId, email, name };
  }

  return { authorized: false, userId, email, name };
}

// Recebe a sessão já verificada para não consultar o Clerk duas vezes por render.
export async function listAdmins(session: AdminSession): Promise<AdminMember[]> {
  if (!session.authorized) return [];

  const client = await clerkClient();

  const [usersRes, invitesRes] = await Promise.all([
    client.users.getUserList({ limit: 100 }),
    client.invitations.getInvitationList({ status: "pending", limit: 100 }),
  ]);

  const active: AdminMember[] = usersRes.data
    .filter((u) => u.publicMetadata?.role === "admin")
    .map((u) => {
      const email = getPrimaryEmail(u);
      return {
        id: u.id,
        email,
        name: u.fullName || u.firstName || email,
        status: "active",
        isCurrentUser: u.id === session.userId,
      };
    });

  const pending: AdminMember[] = invitesRes.data
    .filter((invite) => invite.publicMetadata?.role === "admin")
    .map((invite) => ({
      id: invite.id,
      email: invite.emailAddress,
      name: "Convite aguardando aceite",
      status: "pending",
      isCurrentUser: false,
    }));

  return [...active, ...pending];
}

export function getEnvStatus(): EnvStatusItem[] {
  return variaveisAmbiente.map((item) => ({
    ...item,
    configurada: Boolean(process.env[item.chave]?.trim()),
  }));
}