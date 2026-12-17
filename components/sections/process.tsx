import Image from "next/image";
import { processSteps } from "@/lib/content";

const Process = () => {
  return (
    <section className="text-secondary">
      <div data-reveal="stagger" className="max-w-3xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-[40px] font-bold">
          Toda campanha segue um processo.
          <br className="hidden sm:block" />O problema é que a maioria ignora
          isso.
        </h2>
        <p className="text-lg sm:text-xl md:text-2xl mt-6">
          Minha metodologia está organizada em três etapas:
        </p>
      </div>

      <div
        data-reveal="stagger"
        className="grid grid-cols-1 gap-6 my-12 mx-auto md:my-16 lg:grid-cols-3 lg:gap-5"
      >
        {processSteps.map((item) => (
          <div
            key={item.title}
            className="relative mx-auto flex aspect-square w-full max-w-80 justify-center items-center bg-secondary rounded-full transition-transform duration-500 hover:scale-[1.03] lg:max-w-93.25"
          >
            <div className="flex max-w-[78%] flex-col justify-center items-center gap-3 sm:gap-4">
              <Image
                src={item.iconPath}
                alt=""
                aria-hidden="true"
                width={57}
                height={57}
              />
              <h3 className="text-primary text-3xl sm:text-5xl">
                {item.title}
              </h3>

              <p className="max-w-3xs text-base lg:text-lg text-primary text-center">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <p data-reveal className="text-lg font-semibold md:text-xl text-center">
        Isso não é teoria.
      </p>

      <p
        data-reveal
        data-reveal-delay="1"
        className="text-lg md:text-xl text-center"
      >
        É a dinâmica real de campanhas que funcionam.
      </p>
    </section>
  );
};

export default Process;
