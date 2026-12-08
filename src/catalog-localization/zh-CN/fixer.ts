import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Fixer",
  description: "最新与历史外汇汇率数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "FIXER_API_KEY",
      description: "用作 access_key 查询参数的 Fixer API 密钥。可从您的 Fixer 仪表板获取：https://fixer.io/dashboard。",
    },
  },
};
