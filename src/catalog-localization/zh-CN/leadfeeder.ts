import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Leadfeeder",
  description: "企业识别、访客分析与销售线索发现",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "LEADFEEDER_API_KEY",
      description:
        "Leadfeeder API 密钥，通过 X-Api-Key 请求头发送。在 Leadfeeder 的 Settings > Personal > API Keys 中创建：https://docs.leadfeeder.com/api/public/getting-started-363633m0",
    },
  },
};
