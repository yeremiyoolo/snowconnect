"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, Wrench, User, Heart } from "lucide-react";

type NavIconItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  match: (pathname: string) => boolean;
};

const NAV_ITEMS: NavIconItem[] = [
  {
    href: "/",
    label: "Inicio",
    icon: Home,
    match: (p) => p === "/",
  },
  {
    href: "/catalogo",
    label: "Catálogo",
    icon: Search,
    match: (p) => p.startsWith("/catalogo"),
  },
  {
    href: "/servicios",
    label: "Servicios",
    icon: Wrench,
    match: (p) => p.startsWith("/servicios"),
  },
  {
    href: "/account",
    label: "Cuenta",
    icon: User,
    match: (p) => p.startsWith("/account"),
  },
];

export function DynamicIslandFavorites({
  favoritesHref = "/favoritos",
}: {
  favoritesHref?: string;
}) {
  const pathname = usePathname();
  const isFavoritesActive = pathname.startsWith(favoritesHref);

  return (
    <div className="md:hidden fixed top-3 inset-x-0 z-50 flex justify-center pointer-events-none px-4">
      <Link
        href={favoritesHref}
        aria-label="Favoritos"
        className="pointer-events-auto inline-flex items-center justify-center rounded-full bg-zinc-950/95 dark:bg-zinc-900/95 text-white px-4 py-2 shadow-lg border border-white/15 backdrop-blur-md transition-transform active:scale-95"
      >
        <Heart
          className={`h-4 w-4 transition-colors ${
            isFavoritesActive
              ? "fill-red-500 text-red-500"
              : "text-zinc-200"
          }`}
        />
      </Link>
    </div>
  );
}

export function FacebookStyleBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegación móvil"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 h-12 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md border-t border-zinc-200 dark:border-zinc-800"
    >
      <div className="grid grid-cols-4 h-full">
        {NAV_ITEMS.map(({ href, label, icon: Icon, match }) => {
          const active = match(pathname);
          return (
            <Link
              key={href}
              href={href}
              aria-label={label}
              className={`relative flex items-center justify-center h-full transition-colors ${
                active
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
              }`}
            >
              <Icon className="h-6 w-6 stroke-[2.1]" />
              {active && (
                <span className="absolute bottom-0 inset-x-3 h-[3px] rounded-t-full bg-blue-600 dark:bg-blue-400" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}