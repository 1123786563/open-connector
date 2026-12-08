import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Faktoora",
  description: "电子发票创建、接收、审批与归档",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "FAKTOORA_API_KEY",
      description:
        "Faktoora API 密钥，通过 X-API-KEY 请求头发送。请在 Faktoora 账户设置中生成；参见官方 API 密钥指南：https://docs.faktoora.com/docs/glossary/#api-key",
    },
  },
};
