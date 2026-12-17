"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { externalLinkProps } from "@/lib/site";

export type HeaderLink = { href: string; label: string };

type Props = {
  links: HeaderLink[];
  cta: HeaderLink;
  /**
   * Home: o hero já tem logo e CTA, então o header só aparece depois que o
   * usuário rola além dele.
   */
  revealAfterHero?: boolean;
  /** Barra de progresso de leitura (páginas de case). */
  progress?: boolean;
};

const NavLink = ({
  link,
  className,
  onClick,
}: {
  link: HeaderLink;
  className: string;
  onClick?: () => void;
}) =>
  link.href.startsWith("/") ? (
    <Link href={link.href} className={className} onClick={onClick}>
      {link.label}
    </Link>
  ) : (
    <a href={link.href} className={className} onClick={onClick}>
      {link.label}
    </a>
  );

const SiteHeader = ({ links, cta, revealAfterHero, progress }: Props) => {
  const [open, setOpen] = useState(false);
  const [revealed, setRevealed] = useState(!revealAfterHero);
  const progressRef = useRef<HTMLSpanElement>(null);
  const menuId = useId();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const { scrollY, innerHeight } = window;
      if (revealAfterHero) setRevealed(scrollY > innerHeight * 0.7);
      if (progress && progressRef.current) {
        const max = document.documentElement.scrollHeight - innerHeight;
        const ratio = max > 0 ? Math.min(1, scrollY / max) : 0;
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [revealAfterHero, progress]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onChange);
    };
  }, [open]);

  const hidden = !revealed && !open;
  const close = () => setOpen(false);

  return (
    <header
      inert={hidden}
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-300 ${hidden ? "-translate-y-full" : "translate-y-0"}`}
    >
      <div className="relative border-b border-white/10 bg-[#060606]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-[min(calc(100%-2rem),1200px)] items-center justify-between gap-6 sm:w-[min(calc(100%-3rem),1200px)] md:h-20">
          <Link
            href="/"
            aria-label="Jônatas Manhães, página inicial"
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-system"
          >
            <Image
              src="/images/logo.png"
              alt="Jônatas Manhães"
              width={1658}
              height={878}
              sizes="96px"
              className="h-9 w-auto md:h-11"
            />
          </Link>

          <nav aria-label="Navegação principal" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {links.map((link) => (
                <li key={link.href}>
                  <NavLink
                    link={link}
                    className="text-sm font-medium text-white/80 transition-colors hover:text-green-system focus-visible:text-green-system"
                  />
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={cta.href}
              {...externalLinkProps(cta.href)}
              className="hidden items-center gap-1.5 rounded-tr-xl rounded-bl-xl bg-green-system px-4 py-2.5 text-sm font-semibold text-secondary transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-system sm:inline-flex"
            >
              {cta.label}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls={menuId}
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              className="flex size-11 items-center justify-center rounded-full border border-white/15 text-white lg:hidden"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <div
          id={menuId}
          hidden={!open}
          className="border-t border-white/10 lg:hidden"
        >
          <nav
            aria-label="Navegação principal (menu)"
            className="mx-auto w-[min(calc(100%-2rem),1200px)] py-4"
          >
            <ul className="flex flex-col">
              {links.map((link) => (
                <li key={link.href}>
                  <NavLink
                    link={link}
                    onClick={close}
                    className="block border-b border-white/5 py-3.5 text-lg font-medium text-white"
                  />
                </li>
              ))}
            </ul>
            <a
              href={cta.href}
              {...externalLinkProps(cta.href)}
              onClick={close}
              className="mt-5 flex items-center justify-center gap-2 rounded-tr-2xl rounded-bl-2xl bg-green-system px-5 py-3.5 font-semibold text-secondary"
            >
              {cta.label}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </nav>
        </div>

        {progress && (
          <span
            ref={progressRef}
            aria-hidden="true"
            className="absolute bottom-0 left-0 block h-0.5 w-full origin-left scale-x-0 bg-green-system"
          />
        )}
      </div>
    </header>
  );
};

export default SiteHeader;
