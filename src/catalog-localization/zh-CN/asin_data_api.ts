import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ASIN Data API",
  description: "亚马逊平台数据采集与结构化结果交付",
  auth: {
    api_key: {
      label: "ASIN Data API 密钥",
      placeholder: "ASIN_DATA_API_KEY",
      description:
        "作为 api_key 查询参数发送的 ASIN Data API 密钥。可在 ASIN Data API 仪表板中查找或管理：https://app.asindataapi.com/。",
    },
  },
};
