"use client";

import { useState } from "react";
import { AdminActivities } from "@/components/adminActivities";
import { AdminContent } from "@/components/adminContent";
import type { ContentGroupData } from "@/components/adminContentGroup";
import { AdminEnvForm, type EnvStatusItem } from "@/components/adminEnvForm";
import { AdminMembers, type AdminMember } from "@/components/adminMembers";
import {
  AdminSettingsForm,
  type SettingsFieldData,
} from "@/components/adminSettingsForm";
import { AdminSidebar, type AdminTab } from "@/components/adminSidebar";
import type { Activity } from "@/utils/Activities";
import type { SiteSettings } from "@/utils/Settings";

interface AdminPortalProps {
  settings: SiteSettings;
  fields: SettingsFieldData[];
  contentGroups: ContentGroupData[];
  contentOverrides: Record<string, string>;
  activities: Activity[];
  envStatus: EnvStatusItem[];
  admins: AdminMember[];
  userName: string;
  userEmail: string;
}

export function AdminPortal({
  settings,
  fields,
  contentGroups,
  contentOverrides,
  activities,
  envStatus,
  admins,
  userName,
  userEmail,
}: AdminPortalProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>("config");

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-black-2 text-white">
      <AdminSidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        userName={userName}
        userEmail={userEmail}
      />

      <main className="flex-1 p-6 sm:p-10 max-w-5xl w-full mx-auto">
        {activeTab === "config" && (
          <AdminSettingsForm settings={settings} fields={fields} />
        )}
        {activeTab === "content" && (
          <AdminContent groups={contentGroups} overrides={contentOverrides} />
        )}
        {activeTab === "activities" && <AdminActivities activities={activities} />}
        {activeTab === "admins" && <AdminMembers admins={admins} />}
        {activeTab === "env" && <AdminEnvForm envStatus={envStatus} />}
      </main>
    </div>
  );
}
