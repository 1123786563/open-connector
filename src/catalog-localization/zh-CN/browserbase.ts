import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Browserbase",
  description: "面向网页自动化应用的托管浏览器会话",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "bb_live_xxx",
      description:
        "Browserbase API 密钥，用于 X-BB-API-Key 头。在 Browserbase 仪表盘设置中找到：https://docs.browserbase.com/introduction/getting-started。",
    },
  },
};
