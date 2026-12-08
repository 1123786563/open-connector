import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Jiminny",
  description: "销售会话分析、通话评分与辅导",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "JIMINNY_API_KEY",
      description:
        "Jiminny API 密钥，作为 Bearer 令牌发送。管理员和所有者可在 Jiminny 的组织设置 > 常规 > API 密钥中生成：https://help.jiminny.com/en/articles/9527212-what-is-the-jiminny-api",
    },
  },
};
