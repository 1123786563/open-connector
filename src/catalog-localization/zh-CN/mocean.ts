import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mocean",
  description: "短信投递、号码信息与消息服务",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "MOCEAN_API_TOKEN",
      description:
        "Mocean API 令牌，作为 Authorization Bearer 令牌发送。在“仪表盘 > API 账户 > 生成令牌”中生成：https://dashboard.moceanapi.com/。",
    },
  },
};
