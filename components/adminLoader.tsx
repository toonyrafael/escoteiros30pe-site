import { AdminDenied } from "@/components/adminDenied";
import { AdminPortal } from "@/components/adminPortal";
import { camposConfiguracaoSite, gruposConteudo } from "@/config/site";
import { getAdminSession, getEnvStatus, listAdmins } from "@/utils/Admin";
import { readActivities } from "@/utils/Activities";
import { readContentOverrides } from "@/utils/Content";
import { readSiteSettings } from "@/utils/Settings";

export async function AdminLoader() {
  const session = await getAdminSession();

  if (!session.authorized) {
    return <AdminDenied email={session.email} />;
  }

  const [settings, contentOverrides, activities, admins] = await Promise.all([
    readSiteSettings(),
    readContentOverrides(),
    readActivities(),
    listAdmins(session),
  ]);

  return (
    <AdminPortal
      settings={settings}
      fields={camposConfiguracaoSite}
      contentGroups={gruposConteudo}
      contentOverrides={contentOverrides}
      activities={activities}
      envStatus={getEnvStatus()}
      admins={admins}
      userName={session.name}
      userEmail={session.email}
    />
  );
}
