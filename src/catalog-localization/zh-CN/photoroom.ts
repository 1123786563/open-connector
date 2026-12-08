import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Photoroom",
  description: "AI 商品图片编辑与背景处理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PHOTOROOM_API_KEY",
      description:
        "Photoroom API 密钥，随 x-api-key 请求头发送。在 Photoroom API 仪表板中激活 API 并创建或管理密钥：https://app.photoroom.com/api-dashboard。",
    },
  },
};
