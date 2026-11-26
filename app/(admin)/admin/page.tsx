import { redirect } from "next/navigation";
import AdminClient from "./AdminClient";
import { getAdminData } from "@/app/actions/admin";

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  let data;
  try {
    data = await getAdminData();
  } catch {
    redirect("/login?callbackUrl=/admin");
  }
  
  return <AdminClient initialData={data} />;
}
