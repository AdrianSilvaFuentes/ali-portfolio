import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseArticle } from "@/components/case/case-article";
import { CaseFull } from "@/components/case/case-full";
import { getDictionary, hasCasePage } from "@/content";
import { caseKeyFromSlug, caseKeys, cases, isLocale, locales, pages } from "@/i18n/config";
import { caseAlternates } from "@/i18n/metadata";

/**
 * As páginas de caso, dentro de Trabalho e com o endereço traduzido:
 * /pt/casos/pesquisa-armazens, /en/cases/warehouse-research. Só existem dentro de Casos;
 * qualquer outra combinação dá 404. Casos ainda sem estudo escrito (`study` ou `article`) ficam ocultos
 * e também dão 404.
 */
export function generateStaticParams() {
  return locales.flatMap((lang) =>
    caseKeys
      .filter((key) => hasCasePage(getDictionary(lang).work.cases[key]))
      .map((key) => ({ lang, page: pages.work[lang], slug: cases[key][lang] })),
  );
}
export const dynamicParams = false;

async function resolve(params: PageProps<"/[lang]/[page]/[slug]">["params"]) {
  const { lang, page, slug } = await params;
  if (!isLocale(lang) || page !== pages.work[lang]) return null;
  const key = caseKeyFromSlug(lang, slug);
  if (!key) return null;
  const t = getDictionary(lang);
  if (!hasCasePage(t.work.cases[key])) return null;
  return { lang, key, t };
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/[page]/[slug]">): Promise<Metadata> {
  const found = await resolve(params);
  if (!found) return {};
  const { lang, key, t } = found;
  return {
    title: `${t.work.cases[key].title} · ${t.site.name}`,
    description: t.work.cases[key].summary,
    alternates: caseAlternates(lang, key),
  };
}

export default async function CasePage({ params }: PageProps<"/[lang]/[page]/[slug]">) {
  const found = await resolve(params);
  if (!found) notFound();
  const { lang, key, t } = found;
  const { study, article } = t.work.cases[key];
  if (study) return <CaseFull lang={lang} caseKey={key} t={t} study={study} />;
  if (article) return <CaseArticle lang={lang} caseKey={key} t={t} article={article} />;
  notFound();
}
