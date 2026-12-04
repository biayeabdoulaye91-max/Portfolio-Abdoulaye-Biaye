import { redirect } from "next/navigation";
import { sessionAdminValide } from "@/lib/supabase/admin-api";
import { StatistiquesVisites } from "@/components/admin/statistiques-visites";

export const dynamic = "force-dynamic";

export default async function StatistiquesPage() {
  if (!(await sessionAdminValide())) redirect("/admin/login");
  return <StatistiquesVisites />;
}
