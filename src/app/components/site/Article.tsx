import Link from "next/link";
import DataSheet from "./DataSheet";
import { ConsultationButton } from "@/app/components/site/ConsultationModal";
import type { ReactNode } from "react";
import type { ArticleBlock, Post, SiteContent } from "@/content/types";
import { todayIso } from "@/content/retailCalendar";
import {
  calculatorByKind,
  calculatorHref,
  caseByKey,
  caseHref,
  getContent,
  localizeHref,
  postByKey,
  postHref,
  serviceByKey,
  serviceHref,
} from "@/content";
import { ArticleCurve } from "./Charts";
import AbcXyzTool from "./AbcXyzTool";
import Calculator from "./Calculator";
import MarginCalculator from "./MarginCalculator";
import LikeForLikeCalculator from "./LikeForLikeCalculator";
import OpenToBuyPlanner from "./OpenToBuyPlanner";
import MarkdownPlanner from "./MarkdownPlanner";
import PriceLadderTool from "./PriceLadderTool";
import RetailMathTool from "./RetailMathTool";
import SalesReportExample from "./SalesReportExample";
import InventoryAgeTool from "./InventoryAgeTool";
import PvmTool from "./PvmTool";
import StoreKpiTool from "./StoreKpiTool";
import MonthPaceTool from "./MonthPaceTool";
import SkillCheck from "./SkillCheck";
import StockPlanExample from "./StockPlanExample";
import SizeReportExample from "./SizeReportExample";
import RetailCalendar from "./RetailCalendar";
import StockTurnCalculator from "./StockTurnCalculator";
import WssiPlanner from "./WssiPlanner";
import VideoEmbed from "./VideoEmbed";
import s from "./article.module.scss";

const DAX_FUNCTIONS =
  /\b(SUMX?|CALCULATE|REMOVEFILTERS|DIVIDE|FILTER|ALL|VALUES|AVERAGEX?|COUNTROWS|SELECTEDVALUE|DATESYTD|TOTALYTD|SAMEPERIODLASTYEAR|DATESINPERIOD|CALCULATETABLE|ALLEXCEPT|ISBLANK|BLANK|MAXX?|MINX?|IF|VAR|RETURN)\b/g;

function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  const re = new RegExp(DAX_FUNCTIONS.source, "g");
  let m: RegExpExecArray | null;
  while ((m = re.exec(code)) !== null) {
    const i = m.index;
    out.push(code.slice(last, i), <b key={i}>{m[0]}</b>);
    last = i + m[0].length;
  }
  out.push(code.slice(last));
  return out;
}

/** Target of an in-text link: a content key, so one text works with each language's slugs. */
function linkHref(c: SiteContent, kind: string, key: string): string | undefined {
  const at = <T extends { slug: string }>(item: T | undefined, href: (lang: string, slug: string) => string) =>
    item && href(c.locale, item.slug);
  switch (kind) {
    case "post":
      return at(postByKey(c, key), postHref);
    case "case":
      return at(caseByKey(c, key), caseHref);
    case "service":
      return at(serviceByKey(c, key), serviceHref);
    case "tool":
      return at(c.calculators.find((x) => x.key === key), calculatorHref);
    case "page":
      return localizeHref(c.locale, `/${key}`);
  }
}

/** Plain text with in-text links: [label](post:sell-through-rate), also case:, service:, tool:, page: and file: (public/downloads). */
function inline(c: SiteContent, text: string): ReactNode {
  return text.split(/(\[[^\]]+\]\((?:post|case|service|tool|page|file):[a-z0-9.-]+\))/).map((part, i) => {
    const m = i % 2 ? /^\[([^\]]+)\]\((\w+):([a-z0-9.-]+)\)$/.exec(part) : null;
    if (!m) return part;
    if (m[2] === "file") {
      return (
        <a key={i} href={`/downloads/${m[3]}`} className="link" download>
          {m[1]}
        </a>
      );
    }
    const href = linkHref(c, m[2], m[3]);
    return href ? (
      <Link key={i} href={href} className="link">
        {m[1]}
      </Link>
    ) : (
      m[1]
    );
  });
}

/** `standalone`: rendered on the calculator page itself, so no link to it. */
export async function ArticleBody({
  blocks,
  lang = "en",
  standalone = false,
  wide = false,
}: {
  blocks: ArticleBlock[];
  lang?: string;
  standalone?: boolean;
  /** Full-width tools and tables, for pages without a sidebar. */
  wide?: boolean;
}) {
  const c = await getContent(lang);
  const ui = c.ui;
  return (
    <div className={wide ? `${s.body} ${s.wide}` : s.body}>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return <p key={i}>{inline(c, b.text)}</p>;
          case "h2":
            return (
              <h2 key={i} id={b.id}>
                {b.text}
              </h2>
            );
          case "formula":
            return (
              <div key={i} className={s.formula}>
                {b.text}
              </div>
            );
          case "code":
            return (
              <figure key={i} style={{ margin: 0 }}>
                <pre className={s.code}>
                  <code>{highlight(b.code)}</code>
                </pre>
                {b.caption && (
                  <figcaption className={s.codeCaption}>{b.caption}</figcaption>
                )}
              </figure>
            );
          case "chart":
            return (
              <figure key={i} className={s.chart} data-reveal>
                <div className={s.chartHead}>
                  <span>{b.title}</span>
                  <b>{b.legend}</b>
                </div>
                <ArticleCurve />
                <figcaption
                  className="caption"
                  style={{ marginTop: 10, fontSize: 10 }}
                >
                  {b.caption}
                </figcaption>
              </figure>
            );
          case "figure":
            return (
              <figure key={i} className={s.figure}>
                {/* An SVG: next/image would not optimise it, and the intrinsic size prevents layout shift. */}
                <img
                  src={b.src}
                  alt={b.alt}
                  width={b.width}
                  height={b.height}
                  loading="lazy"
                  decoding="async"
                />
                {b.caption && <figcaption>{b.caption}</figcaption>}
              </figure>
            );
          case "table":
            return (
              <div key={i} className={s.table}>
                <DataSheet
                  columns={b.columns}
                  rows={b.rows}
                  caption={b.caption}
                  trendColumn={b.trendColumn}
                  lang={lang}
                />
              </div>
            );
          case "list":
            return (
              <ul key={i} className={s.list}>
                {b.items.map((it) => (
                  <li key={it}>{inline(c, it)}</li>
                ))}
              </ul>
            );
          case "sources":
            return (
              <ul key={i} className={s.sources}>
                {b.items.map((it) => (
                  <li key={it.url}>
                    <a
                      className="link"
                      href={it.url}
                      target="_blank"
                      rel="noopener"
                    >
                      {it.label}
                    </a>
                  </li>
                ))}
              </ul>
            );
          case "calculator": {
            const page = standalone ? undefined : calculatorByKind(c, b.kind);
            return (
              <div key={i} data-calculator={b.kind}>
                {b.kind === "marginMarkup" ? (
                  <MarginCalculator
                    title={b.title}
                    note={b.note}
                    hint={ui.calculatorHint}
                    lang={lang}
                  />
                ) : b.kind === "likeForLike" ? (
                  <LikeForLikeCalculator
                    title={b.title}
                    note={b.note}
                    hint={ui.calculatorHint}
                    lang={lang}
                  />
                ) : b.kind === "abcXyz" ? (
                  <AbcXyzTool title={b.title} note={b.note} hint={ui.calculatorHint} lang={lang} />
                ) : b.kind === "openToBuy" ? (
                  <OpenToBuyPlanner title={b.title} note={b.note} hint={ui.calculatorHint} lang={lang} />
                ) : b.kind === "markdownPlan" ? (
                  <MarkdownPlanner title={b.title} note={b.note} hint={ui.calculatorHint} lang={lang} />
                ) : b.kind === "priceLadder" ? (
                  <PriceLadderTool title={b.title} note={b.note} hint={ui.calculatorHint} lang={lang} />
                ) : b.kind === "salesReport" ? (
                  <SalesReportExample title={b.title} note={b.note} hint={ui.calculatorHint} lang={lang} />
                ) : b.kind === "inventoryAge" ? (
                  <InventoryAgeTool title={b.title} note={b.note} hint={ui.calculatorHint} lang={lang} />
                ) : b.kind === "priceVolumeMix" ? (
                  <PvmTool title={b.title} note={b.note} hint={ui.calculatorHint} lang={lang} />
                ) : b.kind === "skillCheck" ? (
                  <SkillCheck title={b.title} note={b.note} lang={lang} />
                ) : b.kind === "monthPace" ? (
                  <MonthPaceTool title={b.title} note={b.note} hint={ui.calculatorHint} lang={lang} />
                ) : b.kind === "storeKpi" ? (
                  <StoreKpiTool title={b.title} note={b.note} hint={ui.calculatorHint} lang={lang} />
                ) : b.kind === "stockPlan" ? (
                  <StockPlanExample title={b.title} note={b.note} hint={ui.calculatorHint} lang={lang} />
                ) : b.kind === "sizeReport" ? (
                  <SizeReportExample title={b.title} note={b.note} hint={ui.calculatorHint} lang={lang} />
                ) : b.kind === "retailMath" ? (
                  <RetailMathTool title={b.title} note={b.note} hint={ui.calculatorHint} />
                ) : b.kind === "wssi" ? (
                  <WssiPlanner title={b.title} note={b.note} hint={ui.calculatorHint} lang={lang} />
                ) : b.kind === "retailCalendar" ? (
                  <RetailCalendar title={b.title} note={b.note} today={todayIso()} />
                ) : b.kind === "stockTurn" ? (
                  <StockTurnCalculator
                    title={b.title}
                    labels={b.labels ?? {}}
                    note={b.note}
                    hint={ui.calculatorHint}
                    lang={lang}
                  />
                ) : (
                  <Calculator
                    kind={b.kind}
                    title={b.title}
                    labels={b.labels ?? {}}
                    note={b.note}
                    hint={ui.calculatorHint}
                    lang={lang}
                  />
                )}
                {page && (
                  <p style={{ margin: "-14px 0 26px" }}>
                    <Link
                      className="link"
                      href={calculatorHref(lang, page.slug)}
                    >
                      {ui.calculatorMore}
                    </Link>
                  </p>
                )}
              </div>
            );
          }
          case "video":
            return (
              <VideoEmbed
                key={i}
                youtubeId={b.youtubeId}
                title={b.title}
                transcript={b.transcript}
                playLabel={ui.video.play}
                transcriptLabel={ui.video.transcript}
              />
            );
        }
      })}
    </div>
  );
}

export async function ArticleAside({
  lang,
  post,
}: {
  lang: string;
  post: Post;
}) {
  const c = await getContent(lang);
  const headings = post.body.filter(
    (b): b is Extract<ArticleBlock, { type: "h2" }> => b.type === "h2",
  );
  const service = serviceByKey(c, post.serviceKey);
  return (
    <aside className={s.aside}>
      {headings.length > 1 && (
        <nav className={s.toc} aria-label={c.ui.toc}>
          <p className="eyebrow" style={{ color: "var(--text-secondary)" }}>
            {c.ui.toc}
          </p>
          <ol>
            {headings.map((h) => (
              <li key={h.id}>
                <a href={`#${h.id}`}>{h.text}</a>
              </li>
            ))}
          </ol>
        </nav>
      )}
      <div className={s.author}>
        <div className={s.authorHead}>
          <span aria-hidden="true" />
          <div>
            <strong>{c.person.name}</strong>
            <em>{c.person.jobTitle}</em>
          </div>
        </div>
        <p>{c.person.shortBio}</p>
        <Link
          className="link"
          style={{ fontSize: 13 }}
          href={localizeHref(lang, "/about")}
          rel="author"
        >
          {c.ui.aboutLink}
        </Link>
      </div>
      {service && (
        <div className={s.service}>
          <p className="eyebrow" style={{ margin: 0 }}>
            {c.ui.relatedService}
          </p>
          <h3>
            <Link href={serviceHref(lang, service.slug)}>
              {service.cardTitle}
            </Link>
          </h3>
          <p>{service.cardText}</p>
          <ConsultationButton
            href={`${localizeHref(lang, "/contact")}#enquiry`}
            className="btn btn-sm btn-light btn-inline"
          >
            {c.ui.bookConsultation}
          </ConsultationButton>
        </div>
      )}
    </aside>
  );
}

export { s as articleStyles };
