import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Massive (Polygon.io)",
  description: "股票及其他金融资产的市场数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "POLYGON_IO_API_KEY",
      description:
        "Massive（原 Polygon.io）REST API 密钥，作为 apiKey 查询参数传递。从仪表盘的密钥页面获取：https://massive.com/dashboard/keys。",
    },
  },
};
