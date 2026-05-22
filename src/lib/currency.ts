/** Australian dollar — use these helpers so every price shows AUD explicitly. */

export const CURRENCY_CODE = "AUD";

function withAud(suffix: string): string {
  return `${suffix} ${CURRENCY_CODE}`;
}

/** Full dollar amounts, e.g. $1,500,000 AUD */
export function formatAudAmount(value: number): string {
  const formatted = new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: CURRENCY_CODE,
    maximumFractionDigits: 0,
  }).format(value);
  return withAud(formatted);
}

/** Sale / commercial guide prices, e.g. $2.85M AUD */
export function formatAudSalePrice(value: number): string {
  if (value >= 1_000_000) {
    const millions = value / 1_000_000;
    const compact =
      millions % 1 === 0
        ? `$${millions.toFixed(0)}M`
        : `$${millions.toFixed(2).replace(/\.?0+$/, "")}M`;
    return withAud(compact);
  }
  return formatAudAmount(value);
}

/** Weekly rent, e.g. $850/wk AUD */
export function formatAudRentWeekly(value: number): string {
  return withAud(`$${value.toLocaleString("en-AU")}/wk`);
}

/** Filter chip labels for sale price ranges */
export function formatAudSaleRangeLabel(min: number, max: number): string {
  const fmtM = (n: number) => (n >= 1_000_000 ? `$${n / 1_000_000}M` : formatAudAmount(n));
  if (max === Infinity) return `Over ${fmtM(min)} ${CURRENCY_CODE}`;
  if (min === 0) return `Under ${fmtM(max)} ${CURRENCY_CODE}`;
  return `${fmtM(min)} – ${fmtM(max)} ${CURRENCY_CODE}`;
}

/** Filter chip labels for weekly rent ranges */
export function formatAudRentRangeLabel(min: number, max: number): string {
  if (max === Infinity) return `Over $${min.toLocaleString("en-AU")}/wk ${CURRENCY_CODE}`;
  if (min === 0) return `Under $${max.toLocaleString("en-AU")}/wk ${CURRENCY_CODE}`;
  return `$${min.toLocaleString("en-AU")} – $${max.toLocaleString("en-AU")}/wk ${CURRENCY_CODE}`;
}
