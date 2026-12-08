import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Finage",
  description: "股票市场报价、成交与历史价格数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "FINAGE_API_KEY",
      description:
        "作为 apikey 查询参数传递的 Finage API 密钥。在 Finage Moon 仪表板中注册或管理密钥：https://moon.finage.co.uk/register。",
    },
  },
};
