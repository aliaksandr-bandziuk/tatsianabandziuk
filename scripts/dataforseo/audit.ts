/**
 * Post-launch audit. Where the domain actually ranks, and what the gaps are worth.
 *
 *   npx tsx scripts/dataforseo/audit.ts ranked          every keyword the domain ranks for, per market
 *   npx tsx scripts/dataforseo/audit.ts volume <lang>   volumes for research/keywords/gap-<lang>.txt
 *
 * Every response is cached by scripts/dataforseo/client.ts, so re-running costs nothing.
 */
import path from "node:path";
import { writeFileSync } from "node:fs";
import { call, chunk, csvCell, readLines, RESEARCH_DIR, today, totalSpent } from "./client";
import { EXTRA, isLang, PRIMARY, tag, type Lang, type Market } from "./markets";

const d = today();

type RankedItem = {
  keyword_data?: {
    keyword?: string;
    keyword_info?: { search_volume?: number; competition?: string; cpc?: number };
    keyword_properties?: { keyword_difficulty?: number };
    search_intent_info?: { main_intent?: string };
  };
  ranked_serp_element?: {
    serp_item?: {
      rank_group?: number;
      rank_absolute?: number;
      relative_url?: string;
      url?: string;
      etv?: number;
    };
  };
};

const MARKETS: [Lang, Market][] = [
  ["en", PRIMARY.en],
  ["en", EXTRA.en[0]],
  ["pl", PRIMARY.pl],
  ["ru", PRIMARY.ru],
];

async function ranked() {
  const rows: string[] = [
    "market,keyword,position,search_volume,difficulty,intent,url",
  ];
  for (const [lang, market] of MARKETS) {
    const t = tag(market, lang);
    const res = await call<{ items?: RankedItem[]; total_count?: number }>(
      "/v3/dataforseo_labs/google/ranked_keywords/live",
      {
        cache: `ranked-${t}-${d}`,
        estimate: 0.15,
        body: [
          {
            target: "tatsianabandziuk.com",
            location_code: market.code,
            language_code: market.language,
            limit: 1000,
            load_rank_absolute: true,
            order_by: ["ranked_serp_element.serp_item.rank_group,asc"],
          },
        ],
      },
    );
    const items = res.tasks?.[0]?.result?.[0]?.items ?? [];
    console.log(`${t}: ${items.length} ranked keywords (total ${res.tasks?.[0]?.result?.[0]?.total_count ?? "?"})`);
    for (const it of items) {
      rows.push(
        [
          t,
          it.keyword_data?.keyword,
          it.ranked_serp_element?.serp_item?.rank_group,
          it.keyword_data?.keyword_info?.search_volume,
          it.keyword_data?.keyword_properties?.keyword_difficulty,
          it.keyword_data?.search_intent_info?.main_intent,
          it.ranked_serp_element?.serp_item?.relative_url ?? it.ranked_serp_element?.serp_item?.url,
        ]
          .map(csvCell)
          .join(","),
      );
    }
  }
  const out = path.join(RESEARCH_DIR, `ranked-${d}.csv`);
  writeFileSync(out, rows.join("\n") + "\n");
  console.log(`wrote ${out} (${rows.length - 1} rows), spent so far ${totalSpent().toFixed(4)} USD`);
}

async function volume(lang: Lang) {
  const file = path.join(RESEARCH_DIR, `gap-${lang}.txt`);
  const keywords = readLines(file);
  const market = PRIMARY[lang];
  const rows: string[] = ["keyword,search_volume,competition,cpc"];
  for (const [i, batch] of chunk(keywords, 700).entries()) {
    const res = await call<{ keyword?: string; search_volume?: number; competition?: string; cpc?: number }>(
      "/v3/keywords_data/google_ads/search_volume/live",
      {
        cache: `gapvol-${lang}-${i}-${d}`,
        estimate: 0.09,
        body: [{ keywords: batch, location_code: market.code, language_code: market.language }],
      },
    );
    for (const r of res.tasks?.[0]?.result ?? []) {
      rows.push([r.keyword, r.search_volume, r.competition, r.cpc].map(csvCell).join(","));
    }
  }
  const out = path.join(RESEARCH_DIR, `gap-volume-${lang}-${d}.csv`);
  writeFileSync(out, rows.join("\n") + "\n");
  console.log(`wrote ${out} (${rows.length - 1} rows), spent so far ${totalSpent().toFixed(4)} USD`);
}

const [cmd, arg] = process.argv.slice(2);
if (cmd === "ranked") await ranked();
else if (cmd === "volume" && isLang(arg)) await volume(arg);
else {
  console.log("usage: audit.ts ranked | audit.ts volume <en|pl|ru>");
  process.exit(1);
}
