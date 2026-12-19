import { redirect } from "next/navigation";
import { currentUser } from "@/lib/admin/auth";
import AdminShell from "@/components/admin/AdminShell";

// Every admin screen except the login page: only for people who are logged in
export default async function AdminAppLayout({ children }: LayoutProps<"/admin">) {
  const user = await currentUser();
  if (!user) redirect("/admin/login");
  return (
    <AdminShell name={user.name} practice={!process.env.GITHUB_TOKEN}>
      {children}
    </AdminShell>
  );
}
