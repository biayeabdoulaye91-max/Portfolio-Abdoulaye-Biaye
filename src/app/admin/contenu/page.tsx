import { redirect } from "next/navigation";
import { GestionContenu } from "@/components/admin/gestion-contenu";
import { sessionAdminValide } from "@/lib/supabase/admin-api";

export const dynamic = "force-dynamic";

export default async function AdminContenuPage() {
  if (!(await sessionAdminValide())) redirect("/admin/login");
  return <GestionContenu />;
}
