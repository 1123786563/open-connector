import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Open Exchange Rates",
  description: "货币汇率与历史换算数据",
  auth: {
    api_key: {
      label: "应用 ID",
      placeholder: "OPEN_EXCHANGE_RATES_APP_ID",
      description:
        "Open Exchange Rates 应用 ID，随 app_id 查询参数发送。从仪表板获取：https://openexchangerates.org/account/app-ids。",
    },
  },
};
