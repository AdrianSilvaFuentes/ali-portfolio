import { Flag } from "@adriansilvafuentes/ui";
import { BR, ES, US } from "country-flag-icons/react/3x2";
import Image from "next/image";
import type { ReactElement, SVGProps } from "react";
import type { Dictionary } from "@/content";
import pucChile from "../../../public/images/issuers/puc-chile.svg";
import { Container } from "../container";

/**
 * A bandeira de cada idioma, pelo código do lang: as mesmas do seletor de idioma do cabeçalho
 * (português, Brasil; espanhol, Espanha; inglês, EUA).
 */
const flags: Record<string, ReactElement<SVGProps<SVGSVGElement>>> = {
  pt: <BR />,
  es: <ES />,
  en: <US />,
};

/** Formação e idiomas, lado a lado a partir do md. Cada idioma é marcado com o próprio lang. */
export function EducationLanguages({ t }: { t: Dictionary["resume"] }) {
  const edu = t.education;
  return (
    <div className="py-16 md:py-24">
      <Container className="grid gap-12 md:grid-cols-2 md:gap-14">
        <section aria-labelledby="formacao" className="flex flex-col gap-4">
          <h2 id="formacao" className="border-b-2 border-default pb-4 text-title-md">
            {edu.title}
          </h2>
          <div className="flex items-start gap-4">
            {/* Escudo da universidade. Decorativo: o nome está logo ao lado. */}
            <Image src={pucChile} alt="" unoptimized className="h-14 w-auto shrink-0" />
            <div className="flex flex-col gap-1">
              <h3 className="text-title-sm">{edu.degree}</h3>
              <p lang="es" className="text-body-md text-subtle">
                {edu.school}
              </p>
              <p className="text-body-sm text-subtle">{edu.years}</p>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-label-md text-subtle">{edu.honorsTitle}</h3>
            <ul className="flex flex-col gap-1 text-body-md text-subtle">
              {edu.honors.map((honor) => (
                <li key={honor} lang="es">
                  {honor}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section aria-labelledby="idiomas" className="flex flex-col gap-4">
          <h2 id="idiomas" className="border-b-2 border-default pb-4 text-title-md">
            {t.languages.title}
          </h2>
          <ul className="flex flex-col">
            {t.languages.items.map((language) => (
              <li
                key={language.name}
                className="flex items-center justify-between gap-4 border-b border-subtle py-3"
              >
                <span className="flex items-center gap-2">
                  {/* Decorativa: o nome do idioma já está ao lado. */}
                  {flags[language.lang.slice(0, 2)] && (
                    <Flag>{flags[language.lang.slice(0, 2)]}</Flag>
                  )}
                  <span lang={language.lang} className="text-body-md">
                    {language.name}
                  </span>
                </span>
                <span className="text-body-sm text-subtle">{language.level}</span>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </div>
  );
}
