import { Check } from "lucide-react";
import Image from "next/image";

import { audiences, services } from "@/lib/content";
import Button from "../ui/button";

const About = () => {
  return (
    <section className="relative isolate">
      {/*
       * Desktop: a arte original (com o Jônatas) como fundo, mas sem "cover":
       * tem largura proporcional à área de conteúdo e fica alinhada à direita
       * dela, então nunca corta a pessoa nem se afasta do texto em telas
       * largas. O que sobra da seção é a mesma cor das bordas da arte
       * (#0a0a0a, no wrapper #sobre). A foto fica com a borda direita na
       * margem do conteúdo (ela ocupa 55%–84% da largura da arte).
       */}
      <div
        data-reveal="zoom"
        className="pointer-events-none absolute top-16 right-[-22.4%] -z-10 hidden w-[140%] lg:block"
      >
        <Image
          src="/images/bg/bg2.webp"
          alt="Jônatas Manhães, consultor e estrategista de marketing político"
          width={3828}
          height={3402}
          sizes="(min-width: 1280px) 1680px, 140vw"
          className="motion-kenburns-soft h-auto w-full origin-[70%_20%] [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_92%,transparent)]"
        />
      </div>

      <div className="absolute -top-14 -left-64 hidden lg:block">
        <Image
          src="/images/elements/peca.png"
          alt=""
          aria-hidden="true"
          width={250}
          height={500}
          className="motion-float z-40! pointer-events-none rotate-25"
        />
      </div>

      {/*
       * Foto como elemento da seção (antes era parte do fundo e, com o
       * object-cover, cortava o Jônatas em telas largas). Celular: foto em
       * cima; tablet/desktop: texto à esquerda e foto à direita.
       */}
      <div className="grid items-center gap-6 pt-2 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:gap-8 md:py-24 lg:grid-cols-[minmax(0,34.5rem)_minmax(0,1fr)] lg:gap-0 lg:pt-28 lg:pb-24">
        <div
          data-reveal="zoom"
          className="mx-auto -mb-4 w-full max-w-md md:sticky md:top-24 md:order-2 md:mb-0 md:max-w-none md:self-start lg:hidden"
        >
          <Image
            src="/images/about/jonatas-manhaes.webp"
            alt="Jônatas Manhães, consultor e estrategista de marketing político"
            width={1200}
            height={1650}
            sizes="(max-width: 768px) 92vw, 50vw"
            className="portrait-fade h-auto w-full"
          />
        </div>

        <div data-reveal="stagger" className="text-center md:text-start">
          <h2 className="mx-auto max-w-md text-2xl text-white md:mx-0 md:text-3xl lg:text-4xl">
            Quem é Jônatas Manhães
          </h2>

          <p className="mx-auto mt-3 max-w-80 text-base leading-snug md:mx-0 md:mt-6 md:max-w-md md:text-xl md:leading-relaxed">
            Sou consultor e estrategista de marketing político, com atuação
            direta na construção de campanhas, mandatos e projetos políticos.
            Trabalho com:
          </p>

          <div
            data-reveal="stagger"
            className="mx-auto mt-5 grid max-w-72 grid-cols-1 gap-2 md:mx-0 md:mt-6 md:max-w-137.5 md:grid-cols-2 md:gap-4"
          >
            {audiences.map((content) => (
              <Button
                className="min-h-9! rounded-full! px-3! py-1.5! text-sm! text-(--color-green)! md:min-h-12! md:px-4! md:py-2! md:text-sm!"
                variant="secondary"
                key={content}
              >
                {content}
              </Button>
            ))}
          </div>

          <p className="mx-auto mt-6 max-w-80 text-base leading-snug md:mx-0 md:max-w-md md:text-xl md:leading-relaxed">
            Minha atuação não se limita à comunicação. Ela envolve leitura de
            cenário, definição estratégica e construção de posicionamento
            competitivo. <br />
            Integro{" "}
            <span className="text-(--color-green)">
              comunicação digital, produção estratégica de conteúdo, articulação
              territorial e mobilização política.
            </span>
          </p>
          <p className="mx-auto mt-5 max-w-80 text-base leading-snug md:mx-0 md:mt-6 md:max-w-md md:text-xl md:leading-relaxed">
            No pleito de 2024, atuei na estratégia de campanhas que alcançaram
            primeiro e segundo lugar em votação no mesmo município, além de
            participar da construção de uma das campanhas mais emblemáticas do
            país, responsável pela eleição da vereadora mais jovem do Brasil.
          </p>
          <p className="mx-auto mt-5 max-w-80 text-base leading-snug md:mx-0 md:mt-6 md:max-w-lg md:text-xl md:leading-relaxed">
            Meu trabalho é orientado por uma premissa simples: <br />{" "}
            <b>sem estratégia, não existe campanha competitiva.</b>
          </p>
        </div>
      </div>
      <hr className="my-10 hidden md:block md:mt-0 md:mb-16" />

      <div className="mx-auto mt-16 mb-16 flex w-[84%] flex-col gap-2.5 md:mt-0 md:w-full md:gap-6 lg:mb-0">
        {/* Serviço principal em faixa: guarda-chuva dos serviços abaixo */}
        <div
          data-reveal
          className="relative rounded border border-[#1C1C1C] bg-linear-to-r from-[#171717] to-[#080808] p-4 md:p-10 lg:px-14 lg:py-12"
        >
          <div className="absolute -top-2.5 left-5 h-5 w-16 rounded bg-(--color-green) shadow-[0_0_2px_var(--color-green),0_0_8px_var(--color-green),0_0_20px_var(--color-green)] md:-top-4 md:left-10 md:h-9 md:w-28 lg:left-14" />
          <div className="flex flex-col gap-2 md:gap-4 lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-14">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-5">
              <Image
                src="/images/elements/torre.png"
                alt=""
                aria-hidden="true"
                width={41}
                height={41}
                className="size-6 shrink-0 md:size-12"
              />
              <p className="text-base leading-tight font-semibold text-(--color-green) md:text-2xl lg:text-[28px]">
                Consultoria em estratégia política e eleitoral
              </p>
            </div>

            <p className="text-sm leading-snug md:text-lg md:leading-normal lg:border-l lg:border-white/10 lg:pl-14 lg:text-xl">
              Atuo diretamente na estruturação estratégica de projetos
              políticos, organizando comunicação, posicionamento e atuação
              eleitoral.
            </p>
          </div>
        </div>

        {/*
         * 5 serviços: 3 + 2 no desktop (grade de 6 colunas, os dois últimos
         * mais largos) e 2 + 2 + 1 no tablet, sem card sobrando sozinho.
         */}
        <div
          data-reveal="stagger"
          className="grid grid-cols-1 gap-2.5 pb-12 md:grid-cols-2 md:gap-6 md:pb-32 lg:grid-cols-6"
        >
          {services.map((activity, index) => (
            <div
              key={activity.title}
              className={`rounded border border-[#1C1C1C] bg-linear-to-r from-[#171717] to-[#080808] p-3.5 transition-colors duration-300 hover:border-(--color-green)/40 md:p-8 lg:p-9 ${
                index < 3 ? "lg:col-span-2" : "lg:col-span-3"
              } ${index === services.length - 1 && services.length % 2 !== 0 ? "md:col-span-2" : ""}`}
            >
              <div className="grid grid-cols-[16px_1fr] gap-x-2 gap-y-1 md:flex md:flex-col md:gap-4">
                <div className="flex size-4 items-center justify-center rounded-full border border-(--color-green) md:size-6">
                  <Check size={8} className="md:size-3" />
                </div>
                <p className="text-base leading-tight font-semibold text-white md:text-lg md:text-(--color-green) lg:text-xl">
                  {activity.title}
                </p>

                <p className="col-start-2 text-sm leading-snug text-white/75 md:text-base md:leading-normal lg:text-lg">
                  {activity.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
