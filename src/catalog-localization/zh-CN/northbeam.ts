import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Northbeam",
  description: "营销归因与广告支出分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "NORTHBEAM_API_KEY",
      description:
        "Northbeam API 密钥，用于 Authorization 头。在 Northbeam 仪表板的 Settings -> API Keys 中创建或复制：https://docs.northbeam.io/docs/authentication",
    },
  },
};
