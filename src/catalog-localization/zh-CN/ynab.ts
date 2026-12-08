import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "YNAB",
  description: "个人预算、支出分类与交易追踪",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "YNAB personal access token",
      description:
        "YNAB 个人访问令牌，随 Authorization Bearer 请求头发送。从开发者设置中创建：https://app.ynab.com/settings/developer。",
    },
  },
};
