import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Paddle",
  description: "数字商品计费与订阅交易",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "pdl_live_apikey_...",
      description:
        "Paddle API 密钥，作为 Bearer 令牌发送。从 Paddle > 开发者工具 > 身份验证中创建或复制：https://developer.paddle.com/api-reference/about/authentication。",
    },
  },
};
