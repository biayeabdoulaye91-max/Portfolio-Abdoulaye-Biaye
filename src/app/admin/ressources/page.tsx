import { redirect } from "next/navigation";
import { GestionRessources } from "@/components/admin/gestion-ressources";
import { sessionAdminValide } from "@/lib/supabase/admin-api";

export const dynamic = "force-dynamic";

export default async function AdminRessourcesPage() {
  if (!(await sessionAdminValide())) redirect("/admin/login");
  return <GestionRessources />;
}
