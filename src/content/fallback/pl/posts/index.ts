import type { Post } from "../../../types";
import { post as sellThroughRate } from "./sell-through-rate";
import { post as likeForLike } from "./like-for-like-dax";
import { post as openToBuy } from "./open-to-buy";
import { post as rowLevelSecurity } from "./row-level-security";
import { post as daxMeasures } from "./dax-measures";
import { post as markupVsMargin } from "./markup-vs-margin";
import { post as dashboardExamples } from "./dashboard-examples";
import { post as pricingStrategy } from "./pricing-strategy";
import { post as pimVsPlm } from "./pim-vs-plm";
import { post as retailKpis } from "./retail-kpis";
import { post as abcXyz } from "./abc-xyz";
import { post as inventoryTurnover } from "./inventory-turnover";
import { post as priceArchitecture } from "./price-architecture";
import { post as productAttributes } from "./product-attributes";
import { post as sellInSellThrough } from "./sell-in-sell-through";
import { post as categoryManagement } from "./category-management";
import { post as salesForecasting } from "./sales-forecasting";
import { post as sizeCurve } from "./size-curve";
import { post as becomeRetailAnalyst } from "./become-retail-analyst";
import { post as wssi } from "./wssi";
import { post as markdownStrategy } from "./markdown-strategy";
import { post as priceVolumeMix } from "./price-volume-mix";
import { post as inventoryAging } from "./inventory-aging";
import { post as storeKpis } from "./store-kpis";
import { post as excelStoreDashboard } from "./excel-store-dashboard";

/** Articles in this language, newest first by date (the blog sorts by date). */
export const posts: Post[] = [
  sellThroughRate,
  likeForLike,
  openToBuy,
  rowLevelSecurity,
  daxMeasures,
  markupVsMargin,
  dashboardExamples,
  pricingStrategy,
  pimVsPlm,
  retailKpis,
  abcXyz,
  inventoryTurnover,
  priceArchitecture,
  productAttributes,
  sellInSellThrough,
  categoryManagement,
  salesForecasting,
  sizeCurve,
  becomeRetailAnalyst,
  wssi,
  markdownStrategy,
  priceVolumeMix,
  inventoryAging,
  storeKpis,
  excelStoreDashboard,
];
