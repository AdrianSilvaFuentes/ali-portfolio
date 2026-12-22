import { IconArrowDown, IconArrowLeft } from "@tabler/icons-react";
import Link from "next/link";
import type { Dictionary } from "@/content";
import type { CaseArticleBlock, CaseArticleContent } from "@/content/pt";
import { type CaseKey, type Locale, pagePath } from "@/i18n/config";
import { Container } from "../container";
import { Eyebrow, textLinkClass } from "../home/section";
import { CardGrid, Meta, MethodGrid, Section, TagList } from "./case-full";
import { CaseImage } from "./case-image";
import { NextCase } from "./case-study";
import { CaseVideo } from "./case-video";

/**
 * A página de um caso em formato de artigo: o mesmo cabeçalho e as mesmas seções numeradas
 * do molde, mas com as seções na ordem do texto original (Resumo, Contexto, Problema...).
 * Os textos vêm de `article`, no arquivo de conteúdo.
 */
export function CaseArticle({
  lang,
  caseKey,
  t,
  article,
}: {
  lang: Locale;
  caseKey: CaseKey;
  t: Dictionary;
  article: CaseArticleContent;
}) {
  const item = t.work.cases[caseKey];
  const labels = t.work.caseStudy;
  const wideCover = article.cover.width / article.cover.height >= 2;

  return (
    <>
      <section aria-labelledby="caso-titulo">
        <Container className="flex flex-col gap-6 py-10 md:py-14">
          <Link href={pagePath(lang, "work")} className={`${textLinkClass} self-start`}>
            <IconArrowLeft aria-hidden className="size-4" />
            {t.work.caseTemplate.back}
          </Link>
          <Eyebrow>
            {item.company} · {item.years} · {item.role}
          </Eyebrow>
          <TagList tags={item.tags} />
          <div className="flex flex-col gap-3">
            <h1 id="caso-titulo" className="max-w-4xl text-title-lg">
              {item.title}
            </h1>
            <p className="max-w-2xl text-body-lg text-subtle">{article.subtitle}</p>
          </div>
          <dl className="grid gap-x-6 gap-y-5 border-t-2 border-default pt-4 sm:grid-cols-2 lg:grid-cols-3">
            {article.facts.map((fact) => (
              <Meta key={fact.label} label={fact.label}>
                <span className="text-body-md">{fact.value}</span>
              </Meta>
            ))}
          </dl>
          <CaseImage
            image={article.cover}
            label={labels.image}
            reserved={t.home.reserved}
            // Capa larga (como as 1168 × 420 dos outros casos) ocupa a largura toda; as mais
            // altas ficam mais estreitas, para não tomar a tela.
            sizes={
              wideCover ? "(min-width: 1280px) 1168px, 100vw" : "(min-width: 1024px) 768px, 100vw"
            }
            preload
            quality={90}
            className={wideCover ? undefined : "max-w-3xl"}
          />
        </Container>
      </section>

      {article.sections.map((section, index) => (
        <Section
          key={section.id}
          id={section.id}
          number={index + 1}
          title={section.title}
          sunken={index % 2 === 1}
        >
          {section.blocks.map((block, blockIndex) => (
            <Block
              // Os blocos não mudam de ordem: a posição serve de chave.
              // biome-ignore lint/suspicious/noArrayIndexKey: lista fixa, vinda do conteúdo
              key={blockIndex}
              block={block}
              labelledBy={section.id}
              videoLabels={labels.video}
              imageLabels={{ label: labels.image, reserved: t.home.reserved }}
            />
          ))}
        </Section>
      ))}

      <NextCase lang={lang} caseKey={caseKey} t={t} />
    </>
  );
}

function Block({
  block,
  labelledBy,
  videoLabels,
  imageLabels,
}: {
  block: CaseArticleBlock;
  /** O id do título da seção, que dá nome às tabelas. */
  labelledBy: string;
  videoLabels: { play: string; pause: string };
  /** "Imagem" e "Espaço reservado", para quando o arquivo ainda não existir. */
  imageLabels: { label: string; reserved: string };
}) {
  switch (block.kind) {
    case "text":
      return <p className="max-w-2xl text-body-lg">{block.text}</p>;
    case "heading":
      return <h3 className="text-title-sm">{block.text}</h3>;
    case "cards":
      return <CardGrid cards={block.cards} />;
    case "methods":
      return <MethodGrid cards={block.cards} {...imageLabels} />;
    case "stages":
      return <Stages block={block} />;
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List
          className={`flex max-w-2xl flex-col gap-2 pl-5 text-body-md ${block.ordered ? "list-decimal" : "list-disc"}`}
        >
          {block.items.map((listItem) => (
            <li key={listItem.text}>
              {listItem.label && <strong className="font-medium">{listItem.label}</strong>}{" "}
              {listItem.text}
            </li>
          ))}
        </List>
      );
    }
    case "metrics":
      return (
        <div className="flex flex-col gap-3">
          <h3 className="text-body-sm text-subtle">{block.label}</h3>
          <ul className="grid gap-6 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {block.items.map((metric) => (
              <li
                key={metric.label}
                className="flex flex-col gap-1.5 border-t-2 border-default pt-3"
              >
                <span className="text-display">{metric.value}</span>
                <span className="text-body-sm text-subtle">{metric.label}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "video":
      return <CaseVideo video={block.video} labels={videoLabels} />;
    case "table":
      return <Table block={block} labelledBy={labelledBy} />;
    case "image":
      return (
        // Imagem vertical (ex.: folha de esboços) fica mais estreita, para não ocupar a tela toda.
        <figure
          className={`flex flex-col gap-2 ${block.image.height > block.image.width ? "max-w-md" : "max-w-3xl"}`}
        >
          <CaseImage
            image={block.image}
            label={imageLabels.label}
            reserved={imageLabels.reserved}
            sizes="(min-width: 1024px) 768px, 100vw"
          />
          {block.caption && (
            <figcaption className="text-body-sm text-subtle">{block.caption}</figcaption>
          )}
        </figure>
      );
  }
}

/**
 * Uma tabela do caso, com a primeira coluna como cabeçalho de cada linha. Com `stack`, no
 * celular cada linha vira um bloco e cada célula leva o próprio rótulo, para não precisar
 * rolar para o lado. A tabela continua sendo <table> de verdade para o leitor de tela.
 */
function Table({
  block,
  labelledBy,
}: {
  block: Extract<CaseArticleBlock, { kind: "table" }>;
  labelledBy: string;
}) {
  const { columns, rows, stack } = block;
  const rowClass = stack ? "max-md:flex max-md:flex-col max-md:gap-2 max-md:py-4" : "";
  const cellClass = stack ? "max-md:flex max-md:flex-col max-md:gap-1 max-md:p-0" : "";
  const label = (index: number) =>
    stack && (
      <span aria-hidden className="text-body-sm text-subtle md:hidden">
        {columns[index]}
      </span>
    );

  return (
    <div className="max-w-3xl">
      <table
        aria-labelledby={labelledBy}
        className={`w-full border-collapse border-b border-subtle text-left ${stack ? "max-md:block" : ""}`}
      >
        <thead className={stack ? "max-md:sr-only" : ""}>
          <tr>
            {columns.map((column) => (
              <th
                key={column}
                scope="col"
                className="pr-4 pb-3 align-bottom text-body-sm font-normal text-subtle last:pr-0"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className={stack ? "max-md:block" : ""}>
          {rows.map((row, rowIndex) => (
            <tr
              key={row.join("|")}
              className={`border-t ${rowIndex === 0 ? "border-default" : "border-subtle"} ${rowClass}`}
            >
              {row.map((cell, cellIndex) =>
                cellIndex === 0 ? (
                  <th
                    key={cell}
                    scope="row"
                    className={`py-3 pr-4 align-top text-label-md ${cellClass}`}
                  >
                    {label(cellIndex)}
                    {cell}
                  </th>
                ) : (
                  <td
                    // biome-ignore lint/suspicious/noArrayIndexKey: as células repetem texto ("Painéis")
                    key={cellIndex}
                    className={`py-3 pr-4 align-top text-body-sm last:pr-0 ${cellClass}`}
                  >
                    {label(cellIndex)}
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Diagrama em etapas, como o do conceito no case da CognCore: cada etapa é uma linha de
 * caixas, ligadas por setas (decorativas) de cima para baixo. A última fica em destaque,
 * com a cor da marca só no fundo, como no fluxo do case da Wiipo.
 */
function Stages({ block }: { block: Extract<CaseArticleBlock, { kind: "stages" }> }) {
  const last = block.stages.length - 1;
  return (
    <figure aria-label={block.label} className="max-w-3xl">
      <ol className="flex flex-col items-center gap-3">
        {block.stages.map((stage, index) => (
          <li
            key={stage.label ?? stage.items[0]?.title}
            className="flex w-full flex-col items-center gap-3"
          >
            {index > 0 && <IconArrowDown aria-hidden className="size-6 text-icon-default" />}
            {stage.label && <p className="text-label-lg">{stage.label}</p>}
            <ul className="flex flex-wrap justify-center gap-2">
              {stage.items.map((item) => (
                <li
                  key={item.title}
                  className={`flex flex-col items-center gap-1 rounded-sm border border-default text-center ${index === last ? "bg-primary-subtle px-5 py-4" : "bg-surface-raised px-4 py-2.5"}`}
                >
                  <span className="text-body-sm">{item.title}</span>
                  {item.note && <span className="text-body-sm text-subtle">{item.note}</span>}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </figure>
  );
}
