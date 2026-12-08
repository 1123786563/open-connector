import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PDF Vector",
  description: "文档提取、结构化解析与基于来源的问答",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PDFVECTOR_API_KEY",
      description:
        "PDF Vector API 密钥，以 Bearer token 发送。可在 https://app.pdfvector.com 注册账号并通过控制台管理 API 密钥。",
    },
  },
};
