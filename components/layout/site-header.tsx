"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { externalLinkProps, site } from "@/lib/site";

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
  children,
}: {
  link: HeaderLink;
  className: string;
  onClick?: () => void;
  children?: React.ReactNode;
}) =>
  link.href.startsWith("/") ? (
    <Link href={link.href} className={className} onClick={onClick}>
      {children ?? link.label}
    </Link>
  ) : (
    <a href={link.href} className={className} onClick={onClick}>
      {children ?? link.label}
    </a>
  );

const BAR =
  "absolute left-0 h-0.5 rounded bg-current transition-all duration-300 motion-reduce:transition-none";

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
    // Menu em tela cheia: a página atrás não rola.
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onChange);
    };
  }, [open]);

  const hidden = !revealed && !open;
  const close = () => setOpen(false);

  return (
    <>
      <header
        inert={hidden}
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-300 ${hidden ? "-translate-y-full" : "translate-y-0"}`}
      >
        <div
          className={`relative border-b border-white/10 backdrop-blur-md transition-colors duration-300 ${open ? "bg-[#0b0b0b]" : "bg-[#060606]/85"}`}
        >
          <div className="mx-auto flex h-16 w-[min(calc(100%-2rem),1200px)] items-center justify-between gap-6 sm:w-[min(calc(100%-3rem),1200px)] md:h-20">
            <Link
              href="/"
              aria-label="Jônatas Manhães, página inicial"
              onClick={close}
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
                className="relative -mr-2 grid size-11 cursor-pointer place-items-center rounded-lg text-white focus-visible:outline-2 focus-visible:outline-green-system lg:hidden"
              >
                {/* Hambúrguer que vira X: barras externas giram, a verde some */}
                <span aria-hidden="true" className="relative block h-3.5 w-6">
                  <span
                    className={`${BAR} w-6 bg-current ${open ? "top-1.5 rotate-45" : "top-0"}`}
                  />
                  <span
                    className={`${BAR} top-1.5 bg-green-system ${open ? "w-0 opacity-0" : "w-4 opacity-100"}`}
                  />
                  <span
                    className={`${BAR} w-6 bg-current ${open ? "top-1.5 -rotate-45" : "top-3"}`}
                  />
                </span>
              </button>
            </div>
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

      {/*
       * Menu mobile em tela cheia. Fica fora do <header> porque o transform e o
       * backdrop-filter dele prenderiam o position: fixed à caixa do header.
       * Abre "descendo" (clip-path) e os itens entram em sequência.
       */}
      <div
        id={menuId}
        inert={!open}
        aria-hidden={!open}
        className={`fixed inset-x-0 top-16 bottom-0 z-40 bg-[#0b0b0b] transition-[clip-path] duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] motion-reduce:transition-none md:top-20 lg:hidden ${open ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_100%_0)]"}`}
      >
        <div className="mx-auto flex h-full w-[min(calc(100%-2rem),1200px)] flex-col justify-between overflow-y-auto pt-4 pb-[max(24px,env(safe-area-inset-bottom))] sm:w-[min(calc(100%-3rem),1200px)]">
          <nav aria-label="Navegação principal (menu)">
            <ul className="flex flex-col">
              {links.map((link, index) => (
                <li
                  key={link.href}
                  style={{
                    transitionDelay: open ? `${120 + index * 60}ms` : "0ms",
                  }}
                  className={`border-b border-white/10 transition-[opacity,translate] duration-500 motion-reduce:transition-none ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
                >
                  <NavLink
                    link={link}
                    onClick={close}
                    className="group flex items-center justify-between gap-4 py-5 text-2xl leading-tight text-white [font-family:var(--title-font)] active:text-green-system"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="text-sm font-bold text-green-system [font-family:var(--general-font)]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {link.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-2xl text-[#5a5a5a] transition-[translate,color] group-hover:translate-x-1 group-hover:text-green-system"
                    >
                      →
                    </span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div
            style={{
              transitionDelay: open ? `${180 + links.length * 60}ms` : "0ms",
            }}
            className={`mt-8 flex flex-col gap-3 transition-[opacity,translate] duration-500 motion-reduce:transition-none ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
          >
            <a
              href={cta.href}
              {...externalLinkProps(cta.href)}
              onClick={close}
              className="flex min-h-14 items-center justify-center gap-2 rounded-tr-2xl rounded-bl-2xl bg-green-system px-5 py-4 text-lg font-semibold text-secondary"
            >
              {cta.label}
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>
            <p className="text-center text-sm text-white/50">
              Atendimento via WhatsApp · {site.contact.phone}
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SiteHeader;
