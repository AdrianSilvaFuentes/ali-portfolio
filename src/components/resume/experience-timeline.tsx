import { IconArrowRight, IconBriefcase, IconCalendar, IconMapPin } from "@tabler/icons-react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/content";
import { type Locale, pagePath } from "@/i18n/config";
import logoMrc from "../../../public/images/companies/mrc.webp";
import logoNodo from "../../../public/images/companies/nodo.webp";
import logoNuvia from "../../../public/images/companies/nuvia.webp";
import logoSenior from "../../../public/images/companies/senior.webp";
import logoStaff from "../../../public/images/companies/staff.webp";
import logoRio from "../../../public/images/companies/the-rio-system.webp";
import logoWiipo from "../../../public/images/companies/wiipo.webp";

import { HomeSection, textLinkClass } from "../home/section";

/**
 * O logo de cada empresa, como no LinkedIn, achado pelo nome no título do cargo (o nome da
 * empresa não muda entre os idiomas). Decorativo: o nome já está no título.
 */
const companyLogos: [string, StaticImageData][] = [
  ["Nuvia", logoNuvia],
  ["Wiipo", logoWiipo],
  ["Senior", logoSenior],
  ["NODO", logoNodo],
  ["Rio System", logoRio],
  ["STAFF", logoStaff],
  ["MRC", logoMrc],
];

/**
 * A linha do tempo, do mais recente ao mais antigo. Cada papel mostra o resultado, não a lista
 * de tarefas; os cargos antigos de marketing ficam juntos num item só.
 */
export function ExperienceTimeline({
  lang,
  t,
}: {
  lang: Locale;
  t: Dictionary["resume"]["experience"];
}) {
  return (
    <HomeSection id="linha-do-tempo" sunken className="flex flex-col gap-8">
      <h2 id="linha-do-tempo" className="text-title-md">
        {t.title}
      </h2>
      <ol className="border-b border-default">
        {t.items.map((item) => (
          <li
            key={item.title}
            className="grid gap-3 border-t border-default py-6 md:grid-cols-3 md:gap-8"
          >
            {/* Desktop: período e local na coluna da esquerda. */}
            <JobMeta
              period={item.period}
              place={item.place}
              className="hidden flex-col gap-1 md:flex"
            />
            <div className="flex flex-col gap-2 md:col-span-2">
              {/* O logo fica antes do título, em qualquer tela. */}
              <div className="flex items-center gap-3">
                {(() => {
                  const logo = companyLogos.find(([name]) => item.title.includes(name))?.[1];
                  return logo ? (
                    <Image
                      src={logo}
                      alt=""
                      sizes="40px"
                      className="size-10 shrink-0 rounded-md border border-subtle"
                    />
                  ) : null;
                })()}
                <h3 className="text-title-sm">{item.title}</h3>
              </div>
              {/* Celular: período e local logo abaixo do título do cargo. */}
              <JobMeta
                period={item.period}
                place={item.place}
                className="flex flex-wrap gap-x-4 gap-y-1 md:hidden"
              />
              {item.text && <p className="text-body-md text-default">{item.text}</p>}
              {item.bullets && (
                <ul className="flex list-disc flex-col gap-1.5 pl-5 text-body-md text-default">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
              {item.link && (
                <Link
                  href={`${pagePath(lang, "work")}#web-e-marca`}
                  className={`${textLinkClass} self-start`}
                >
                  {item.link}
                  <IconArrowRight aria-hidden className="size-4" />
                </Link>
              )}
            </div>
          </li>
        ))}
      </ol>
    </HomeSection>
  );
}

/**
 * Período, local e modo de trabalho, cada um com o seu ícone (calendário, pino e maleta).
 * O local e o modo vêm juntos no conteúdo ("São Paulo · remoto") e são separados pelo "·".
 * Os ícones são decorativos: o texto ao lado já diz o que é.
 */
function JobMeta({
  period,
  place,
  className,
}: {
  period: string;
  place: string;
  className: string;
}) {
  const [location, mode] = place.split(" · ");
  const items = [
    { Icon: IconCalendar, text: period },
    { Icon: IconMapPin, text: location },
    ...(mode ? [{ Icon: IconBriefcase, text: mode }] : []),
  ];
  return (
    <ul className={`text-body-md text-subtle ${className}`}>
      {items.map(({ Icon, text }) => (
        <li key={text} className="flex items-center gap-1.5">
          <Icon aria-hidden className="size-4 shrink-0 text-icon-subtle" />
          {text}
        </li>
      ))}
    </ul>
  );
}
