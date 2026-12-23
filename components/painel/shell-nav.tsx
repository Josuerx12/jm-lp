"use client";

import { cn } from "cn";
import {
  CircleUser,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  ScrollText,
  Users,
  UsersRound,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { useState } from "react";

import { Button } from "@/components/painel/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/painel/ui/sheet";

type User = { name: string; role: "ADMIN" | "EDITOR" };

const items = [
  { href: "/painel", label: "Visão geral", icon: LayoutDashboard },
  { href: "/painel/leads", label: "Leads", icon: UsersRound },
  { href: "/painel/teleprompter", label: "Teleprompter", icon: ScrollText },
  {
    href: "/painel/campanhas",
    label: "Campanhas e API",
    icon: Megaphone,
    admin: true,
  },
  { href: "/painel/usuarios", label: "Usuários", icon: Users, admin: true },
  { href: "/painel/conta", label: "Minha conta", icon: CircleUser },
];

const Logo = () => (
  <Image
    src="/images/logo.png"
    alt="Jônatas Manhães"
    width={1658}
    height={878}
    sizes="120px"
    className="h-11 w-auto"
  />
);

function NavContent({
  user,
  onNavigate,
}: {
  user: User;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  return (
    <div className="flex h-full flex-col gap-6 p-4">
      <Link href="/painel" onClick={onNavigate} className="px-2 pt-2">
        <Logo />
      </Link>
      <nav aria-label="Painel" className="flex-1">
        <ul className="grid gap-1">
          {items
            .filter((item) => !item.admin || user.role === "ADMIN")
            .map(({ href, label, icon: Icon }) => {
              const active =
                href === "/painel"
                  ? pathname === href
                  : pathname.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground",
                    )}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    {label}
                  </Link>
                </li>
              );
            })}
        </ul>
      </nav>
      <div className="flex items-center justify-between gap-2 border-t pt-4">
        <div className="min-w-0 px-2">
          <p className="truncate text-sm font-medium">{user.name}</p>
          <p className="text-xs text-muted-foreground">
            {user.role === "ADMIN" ? "Administrador" : "Editor"}
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Sair"
          onClick={() => signOut({ callbackUrl: "/login" })}
        >
          <LogOut aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}

export function ShellNav({ user }: { user: User }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <aside className="fixed inset-y-0 left-0 hidden w-60 border-r bg-[#0b0b0b] lg:block">
        <NavContent user={user} />
      </aside>
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b bg-[#0b0b0b]/95 px-4 backdrop-blur lg:hidden">
        <Logo />
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Abrir menu">
              <Menu aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="w-72 bg-[#0b0b0b] p-0"
            aria-describedby={undefined}
          >
            <SheetTitle className="sr-only">Menu do painel</SheetTitle>
            <NavContent user={user} onNavigate={() => setOpen(false)} />
          </SheetContent>
        </Sheet>
      </header>
    </>
  );
}
