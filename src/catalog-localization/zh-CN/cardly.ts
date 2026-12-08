import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Cardly",
  description: "个性化贺卡、手写样式与礼品寄送",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CARDLY_API_KEY",
      description:
        "Cardly API 密钥，通过 API-Key 请求头发送。API 访问设置完成后，Cardly 会提供测试环境和生产环境 API 密钥：https://api.card.ly/openapi/en-AU/2.2.0。",
    },
  },
};
