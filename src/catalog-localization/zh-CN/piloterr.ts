import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Piloterr",
  description: "网页提取、搜索、截图和公司资料",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PILOTERR_API_KEY",
      description: "在 Piloterr 控制台创建或复制 API 密钥：https://app.piloterr.com/",
    },
  },
};
