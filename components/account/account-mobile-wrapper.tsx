"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";

const SECTION_TITLES: Record<string, string> = {
  "/account/profile": "Perfil",
  "/account/orders": "Mis pedidos",
  "/account/addresses": "Direcciones",
  "/account/address": "Dirección",
  "/account/overview": "Vista general",
  "/account/wallet": "SnowCash",
  "/account/security": "Seguridad",
};

function getSectionTitle(pathname: string): string {
  if (SECTION_TITLES[pathname]) return SECTION_TITLES[pathname];
  const match = Object.entries(SECTION_TITLES).find(([route]) =>
    pathname.startsWith(`${route}/`)
  );
  if (match) return match[1];

  const lastSegment = pathname.split("/").filter(Boolean).pop() || "Cuenta";
  return lastSegment
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function AccountMobileShell({
  sidebar,
  children,
}: {
  sidebar: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isRootAccount = pathname === "/account" || pathname === "/account/";
  const sectionTitle = getSectionTitle(pathname);

  return (
    <>
      {/* MÓVIL (< lg): Estilo Ajustes de iPhone */}
      <div className="lg:hidden">
        {isRootAccount ? (
          <div>{sidebar}</div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-3 border-b border-border bg-card/80 backdrop-blur-md px-3 py-3 rounded-2xl">
              <Link
                href="/account"
                aria-label="Volver a Mi Cuenta"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-foreground hover:bg-secondary transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
              </Link>
              <span className="text-base font-bold text-foreground">
                {sectionTitle}
              </span>
            </div>

            <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
              {children}
            </div>
          </div>
        )}
      </div>

      {/* ESCRITORIO (>= lg): Layout original intacto */}
      <div className="hidden lg:flex lg:flex-row gap-8">
        <aside className="lg:w-1/4 xl:w-1/5">{sidebar}</aside>
        <main className="flex-1">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {children}
          </div>
        </main>
      </div>
    </>
  );
}