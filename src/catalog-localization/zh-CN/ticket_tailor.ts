import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Ticket Tailor",
  description: "活动门票销售与票务订单管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk_...",
      description:
        "Ticket Tailor API 密钥，用作 HTTP Basic Auth 用户名。在 Box office settings > API 中生成密钥：https://help.tickettailor.com/en/articles/4593218-how-do-i-connect-to-the-ticket-tailor-api",
    },
  },
};
