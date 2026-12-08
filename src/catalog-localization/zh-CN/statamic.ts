import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Statamic",
  description: "网站内容管理与站点许可工具",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "STATAMIC_API_TOKEN",
      description:
        "Statamic API 令牌，用作 statamic.com Sites API 的 Bearer 令牌。在 statamic.com 账户中创建令牌：https://statamic.dev/advanced-topics/sites-api",
    },
  },
};
