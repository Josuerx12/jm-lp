import { Mail } from "lucide-react";
import Image from "next/image";

import { contactCta, externalLinkProps, site } from "@/lib/site";

const contacts = [
  {
    icon: null,
    label: "WhatsApp",
    href: contactCta.href,
    externalIconPath: "/images/icons/whatsapp.svg",
  },
  {
    icon: Mail,
    label: "E-mail",
    href: `mailto:${site.contact.email}`,
    externalIconPath: null,
  },
  {
    icon: null,
    label: "Instagram",
    href: site.contact.instagram || "#contact",
    externalIconPath: "/images/icons/instagram.svg",
  },
];

const Footer = () => {
  return (
    <footer id="contact" className="bg-[#0c0c0c] text-white">
      <section
        aria-labelledby="contact-title"
        className="flex flex-col items-center justify-between gap-10 py-16 sm:flex-row md:py-20"
      >
        <h2 id="contact-title" className="sr-only">
          Contato
        </h2>
        <Image
          src="/images/logo.png"
          alt="Jônatas Manhães"
          width={260}
          height={138}
          className="h-auto w-52 sm:w-60"
        />

        <div className="flex items-center gap-5 sm:max-w-lg">
          <address className="flex flex-col gap-2 not-italic">
            {contacts.map(({ icon: Icon, label, href, externalIconPath }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                {...externalLinkProps(href)}
                className="flex size-9 items-center justify-center rounded-sm bg-green-system text-secondary transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-green-system"
              >
                {externalIconPath ? (
                  <Image
                    src={externalIconPath}
                    alt=""
                    width={30}
                    height={30}
                    aria-hidden="true"
                  />
                ) : Icon ? (
                  <Icon size={21} strokeWidth={2} aria-hidden="true" />
                ) : null}
              </a>
            ))}
          </address>
          <p className="text-xl leading-tight font-semibold sm:text-2xl">
            Entre em contato para
            <br /> projetos, consultorias ou
            <br /> parcerias institucionais.
            <a
              href={contactCta.href}
              {...externalLinkProps(contactCta.href)}
              className="mt-3 block text-base font-medium text-green-system underline-offset-4 hover:underline"
            >
              WhatsApp: {site.contact.phone}
            </a>
          </p>
        </div>
      </section>

      <div className="border-t border-white/10 py-4 text-center text-sm text-white/45 md:text-xs">
        © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
      </div>
    </footer>
  );
};

export default Footer;
