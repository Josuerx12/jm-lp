import Image from "next/image";
import { contactCta, externalLinkProps } from "@/lib/site";
import { ButtonLink } from "../ui/button";

const Hero = () => {
  return (
    // No desktop o conteúdo fica ancorado embaixo com respiro fixo: em telas
    // altas a centralização vertical abria um vão grande até a próxima seção.
    <section className="flex min-h-screen items-center lg:items-end">
      <div className="hero-in max-w-xl pt-72 md:py-32 lg:pt-32 lg:pb-20">
        <Image
          src="/images/logo.png"
          alt="Jônatas Manhães"
          width={160}
          height={85}
          className="h-auto w-32 sm:w-40 mx-auto lg:mx-0"
          preload
        />
        <h1 className="mt-8 text-center lg:text-start text-[2rem] leading-[1.08] sm:text-4xl md:text-5xl font-bold text-white">
          <span className="text-(--color-green)">
            Estratégia política, comunicação eleitoral e posicionamento
          </span>{" "}
          para <br className="hidden sm:block" /> quem quer vencer o jogo antes
          da eleição começar
        </h1>
        <p className="mt-6 text-lg text-center lg:text-start leading-relaxed sm:text-xl md:text-2xl text-white">
          Consultoria estratégica para pré-candidatos, candidatos e mandatos que
          precisam estruturar comunicação, narrativa e mobilização eleitoral com
          método, clareza e direção.
        </p>
        <ButtonLink
          href={contactCta.href}
          {...externalLinkProps(contactCta.href)}
          className="mt-8 w-full sm:mt-10 sm:w-10/12"
        >
          {contactCta.label}
        </ButtonLink>
      </div>
    </section>
  );
};

export default Hero;
