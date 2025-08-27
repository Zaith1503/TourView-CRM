
import { PageHeader } from "@/components/shared/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AppearanceForm } from "@/components/settings/appearance-form";
import { AccountsPanel } from "@/components/settings/accounts-panel";
import { DatabasePanel } from "@/components/settings/database-panel";
import { Palette, Users, Database } from "lucide-react";

export default function SettingsPage() {
  return (
    <div>
      <PageHeader title="Settings" />
      <Tabs defaultValue="appearance" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="appearance">
            <Palette className="mr-2 h-4 w-4" />
            Appearance
          </TabsTrigger>
          <TabsTrigger value="accounts">
            <Users className="mr-2 h-4 w-4" />
            Accounts
          </TabsTrigger>
          <TabsTrigger value="database">
            <Database className="mr-2 h-4 w-4" />
            Database
          </TabsTrigger>
        </TabsList>
        <TabsContent value="appearance">
          <AppearanceForm />
        </TabsContent>
        <TabsContent value="accounts">
          <AccountsPanel />
        </TabsContent>
        <TabsContent value="database">
            <DatabasePanel />
        </TabsContent>
      </Tabs>
    </div>
  );
}
