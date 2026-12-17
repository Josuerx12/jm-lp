import { ChevronDown } from "lucide-react";
import Image from "next/image";
import SiteHeader from "@/components/layout/site-header";
import RevealObserver from "@/components/motion/reveal-observer";
import About from "@/components/sections/about";
import Articles from "@/components/sections/articles";
import Cases from "@/components/sections/cases";
import Diagnosis from "@/components/sections/diagnosis";
import Ebooks from "@/components/sections/ebooks";
import Footer from "@/components/sections/footer";
import Hero from "@/components/sections/hero";
import Process from "@/components/sections/process";
import Results from "@/components/sections/results";
import Strategy from "@/components/sections/strategy";
import JsonLd from "@/components/seo/json-ld";
import SectionBackground from "@/components/ui/section-background";
import { contactCta, features } from "@/lib/site";

const navLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#process", label: "Método" },
  { href: "#cases", label: "Cases" },
  { href: "#ebooks", label: "E-books" },
  { href: "#diagnosis", label: "Diagnóstico" },
];

export default function Home() {
  return (
    <>
      <JsonLd />
      <SiteHeader links={navLinks} cta={contactCta} revealAfterHero />
      <main>
        <div className="relative isolate min-h-screen">
          {/* Fundo do hero é o LCP: preload responsivo + leve movimento */}
          <SectionBackground
            priority
            desktop={{ src: "/images/bg/bg1.webp", width: 3822, height: 1914 }}
            mobile={{
              src: "/images/bg/bg1-mobile.webp",
              width: 1600,
              height: 2526,
            }}
            className="motion-kenburns h-full w-full object-cover object-center"
          >
            <div className="motion-glow pointer-events-none absolute top-[2%] left-1/2 aspect-square w-[110vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(215_255_56/0.16)_0%,transparent_62%)] mix-blend-screen lg:top-[-18%] lg:left-[71%] lg:w-[52vw]" />
          </SectionBackground>
          <Hero />
        </div>
        <div className="pt-8 pb-20 md:pt-12 md:pb-28 bg-linear-to-b from-[#060606] to-[#0B0B0B]">
          <Strategy />
        </div>
        <div
          id="sobre"
          className="relative isolate min-h-[434.8vw] bg-black lg:min-h-screen"
        >
          <SectionBackground
            desktop={{ src: "/images/bg/bg2.webp", width: 3828, height: 3402 }}
            mobile={{
              src: "/images/bg/bg-2-3-mobile.webp",
              width: 942,
              height: 4096,
            }}
            className="motion-kenburns-soft absolute inset-x-0 top-0 h-auto w-full lg:inset-0 lg:h-full lg:object-cover lg:object-center"
          />
          <About />
        </div>
        <div
          id="process"
          className="relative rounded-4xl py-20 md:rounded-[81px] md:py-32 bg-green-system"
        >
          <a
            href="#process"
            aria-label="Ir para a seção de processo"
            className="absolute left-1/2 -top-14 z-20 -translate-x-1/2 md:-top-18"
          >
            <div className="relative flex h-20 w-36 items-start justify-center overflow-hidden md:h-24 md:w-44">
              <div className="absolute -bottom-10 h-28 w-32 rounded-t-full bg-green-system" />
              <span className="relative animate-bounce mt-7 flex h-10 w-10 z-20 items-center justify-center rounded-full bg-[#080808] text-green-system md:mt-9">
                <ChevronDown size={22} strokeWidth={3} />
              </span>
            </div>
          </a>

          <Process />
        </div>
        <Results />
        <div
          id="cases"
          className="relative overflow-hidden rounded-4xl bg-[#f4f4f4]  md:rounded-[81px] md:py-28"
        >
          <Cases />
          <Image
            src="/images/elements/peca.png"
            alt=""
            aria-hidden="true"
            width={394}
            height={703}
            className="motion-float-slow pointer-events-none absolute -bottom-20 -left-24 z-10 hidden h-auto w-72 rotate-20 lg:block"
          />
        </div>
        <div
          id="ebooks"
          className="bg-[radial-gradient(circle_at_50%_30%,#111_0%,#080808_48%,#060606_100%)]"
        >
          <Ebooks />
        </div>
        <div id="diagnosis" className="relative isolate bg-[#071008]">
          <SectionBackground
            desktop={{ src: "/images/bg/bg3.webp", width: 3828, height: 3092 }}
            mobile={{
              src: "/images/bg/bg-3-mobile.webp",
              width: 1600,
              height: 2642,
            }}
            className="motion-kenburns-soft absolute inset-x-0 top-0 h-auto w-full lg:inset-0 lg:h-full lg:object-cover lg:object-[left_top]"
          >
            {/* Emenda suave com o fundo escuro da seção de e-books */}
            <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-[#060606] to-transparent" />
          </SectionBackground>
          <Diagnosis />
        </div>
        {features.articles ? (
          <div id="articles" className="bg-[#f4f4f4]">
            <Articles />
          </div>
        ) : (
          // No desktop o card de CTA do Diagnosis fica posicionado em absoluto e
          // invade a seção seguinte; sem os artigos, este espaço o acomoda.
          <div
            aria-hidden="true"
            className="hidden bg-[#0c0c0c] lg:block lg:h-112"
          />
        )}
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
