import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Gender-API.com",
  description: "基于统计的姓名性别与来源估计",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "GENDER_API_TOKEN",
      description:
        "Gender-API.com v2 API 令牌，作为 Bearer 令牌发送。请在您的 Gender-API.com 账户中创建或管理令牌：https://gender-api.com/en/account/auth-tokens",
    },
  },
};
