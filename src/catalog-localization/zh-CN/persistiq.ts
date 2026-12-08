import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PersistIQ",
  description: "管理销售线索并查看外联活动",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PERSISTIQ_API_KEY",
      description:
        "在 PersistIQ 的 Settings > Integrations > API Key 中复制公司 API 密钥：https://app.persistiq.com/。密钥通过 x-api-key 请求头发送。",
    },
  },
};
