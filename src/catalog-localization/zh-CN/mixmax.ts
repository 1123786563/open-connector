import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mixmax",
  description: "销售邮件序列与收件人互动管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "MIXMAX_API_TOKEN",
      description:
        "Mixmax 开发者令牌，通过 X-API-Token 请求头发送。在“我的设置”>“集成”>“API”中创建：https://success.mixmax.com/en/articles/11643056-mixmax-rest-api",
    },
  },
};
