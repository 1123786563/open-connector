import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Shipday",
  description: "本地配送订单管理与配送进度追踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SHIPDAY_API_KEY",
      description:
        "Shipday API 密钥，用作 Authorization: Basic 请求头的值。可在 Shipday 控制台的 API 设置中创建或查看：https://docs.shipday.com/reference。",
    },
  },
};
