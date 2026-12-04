import { redirect } from "next/navigation";
import { GestionMessages } from "@/components/admin/gestion-messages";
import { sessionAdminValide } from "@/lib/supabase/admin-api";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  if (!(await sessionAdminValide())) redirect("/admin/login");
  return <GestionMessages />;
}
