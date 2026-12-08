import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Deck.co",
  description: "用于登录网站操作与数据获取的浏览器智能体",
  auth: {
    api_key: {
      label: "Secret Key",
      placeholder: "sk_live_...",
      description:
        "Deck.co v2 密钥，作为 Bearer 令牌发送。可在 Deck.co 仪表盘的 API 密钥页面创建或查看：https://app.deck.co/api-keys。",
    },
  },
};
