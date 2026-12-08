import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Productboard",
  description: "基于客户反馈与洞察的产品规划",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "PRODUCTBOARD_API_TOKEN",
      description:
        "Productboard 个人访问令牌，用作 Bearer 令牌。在“设置”->“集成”->“公共 API”->“访问令牌”中创建，如 https://developer.productboard.com/reference/api-token 所述。",
    },
  },
};
