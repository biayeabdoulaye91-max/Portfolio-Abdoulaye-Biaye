import { redirect } from "next/navigation";
import { sessionAdminValide } from "@/lib/supabase/admin-api";
import { GestionMedias } from "@/components/admin/gestion-medias";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await sessionAdminValide())) redirect("/admin/login");
  return <GestionMedias />;
}
