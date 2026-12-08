import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Skio",
  description: "电商订阅、周期订单与客户管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SKIO_API_KEY",
      description:
        "Skio API 密钥，通过 Authorization 请求头以 API <key> 形式发送。在 Skio 仪表板的“API 与集成”>“API”下生成：https://help.skio.com/docs/using-the-skio-api",
    },
  },
};
