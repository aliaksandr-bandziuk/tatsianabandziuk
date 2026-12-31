import type { Post } from "../../../types";
import { post as weeksOfCover } from "./weeks-of-cover";
import { post as weeklyTradingReport } from "./weekly-trading-report";
import { post as retailCalendar454 } from "./retail-calendar-454";
import { post as likeForLikeDax } from "./like-for-like-dax";
import { post as retailStarSchema } from "./retail-star-schema";
import { post as sellThroughRate } from "./sell-through-rate";
import { post as openToBuy } from "./open-to-buy";
import { post as rowLevelSecurity } from "./row-level-security";
import { post as daxMeasures } from "./dax-measures";
import { post as markupVsMargin } from "./markup-vs-margin";
import { post as dashboardExamples } from "./dashboard-examples";
import { post as pricingStrategy } from "./pricing-strategy";
import { post as pimVsPlm } from "./pim-vs-plm";
import { post as wssi } from "./wssi";
import { post as retailMath } from "./retail-math";
import { post as retailKpis } from "./retail-kpis";
import { post as abcXyz } from "./abc-xyz";
import { post as rangePlanning } from "./range-planning";
import { post as priceArchitecture } from "./price-architecture";
import { post as productAttributes } from "./product-attributes";
import { post as sellInSellThrough } from "./sell-in-sell-through";
import { post as markdownStrategy } from "./markdown-strategy";
import { post as assortmentProcess } from "./assortment-process";
import { post as sizeCurve } from "./size-curve";
import { post as analystRoles } from "./analyst-roles";
import { post as merchandisePlannerCareer } from "./merchandise-planner-career";
import { post as priceVolumeMix } from "./price-volume-mix";
import { post as inventoryAging } from "./inventory-aging";
import { post as storeKpis } from "./store-kpis";
import { post as excelStoreDashboard } from "./excel-store-dashboard";

/** Articles in this language, newest first by date (the blog sorts by date). */
export const posts: Post[] = [
  sellThroughRate,
  openToBuy,
  rowLevelSecurity,
  daxMeasures,
  markupVsMargin,
  dashboardExamples,
  pricingStrategy,
  pimVsPlm,
  retailKpis,
  abcXyz,
  rangePlanning,
  priceArchitecture,
  productAttributes,
  sellInSellThrough,
  markdownStrategy,
  assortmentProcess,
  sizeCurve,
  analystRoles,
  merchandisePlannerCareer,
  // Appended rather than inserted: `order` in Sanity is this index.
  weeksOfCover,
  weeklyTradingReport,
  retailCalendar454,
  likeForLikeDax,
  retailStarSchema,
  wssi,
  retailMath,
  priceVolumeMix,
  inventoryAging,
  storeKpis,
  excelStoreDashboard,
];
