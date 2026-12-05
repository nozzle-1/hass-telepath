// ECharts ships its French locale as ESM, with declarations at a different path.
declare module "echarts/lib/i18n/langFR.js" {
  const locale: typeof import("echarts/types/src/i18n/langFR").default;
  export default locale;
}
