import { SidebarNav } from "@/components/account/sidebar-nav";
import { AccountMobileShell } from "@/components/account/account-mobile-wrapper";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/auth/login");
  }

  return (
    <div className="min-h-screen bg-muted/30 pt-24 pb-12">
      <div className="container-premium">
        <div className="mb-8">
          <h1 className="text-3xl font-black tracking-tight text-foreground">
            Mi Cuenta
          </h1>
          <p className="text-muted-foreground">
            Gestiona tus compras, ventas y preferencias desde aquí.
          </p>
        </div>

        <AccountMobileShell sidebar={<SidebarNav />}>
          {children}
        </AccountMobileShell>
      </div>
    </div>
  );
}