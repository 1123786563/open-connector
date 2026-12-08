import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Financial Modeling Prep",
  description: "公司财务报表、市场价格与研究数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "您的 Financial Modeling Prep API 密钥",
      description:
        "作为 apikey 查询参数传递的 Financial Modeling Prep API 密钥。在开发者仪表板中获取或管理密钥：https://site.financialmodelingprep.com/developer/docs/dashboard。",
    },
  },
};
