import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Insites",
  description: "面向搜索与答案引擎优化的网站审计",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_INSITES_API_KEY",
      description:
        "随 api-key 请求头发送的 Insites API 密钥。可在“账户设置 > API 与集成 > API”中创建或复制：https://app.insites.com/。",
    },
  },
};
