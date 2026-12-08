import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Abyssale",
  description: "基于可复用设计模板批量制作品牌图像",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ABYSSALE_API_KEY",
      description:
        "Abyssale API 密钥，通过 x-api-key 请求头发送。可在 Abyssale 账户的 API 页面创建或复制：https://app.abyssale.com/api-key。",
    },
  },
};
