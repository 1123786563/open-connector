import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SuiteDash",
  description: "查询 SuiteDash CRM 联系人、公司和自定义字段定义。",
  auth: {
    api_key: {
      label: "Secret Key",
      description:
        "在 SuiteDash 的 Integrations > Secure API 中创建 Secret Key 并粘贴到此处：https://help.suitedash.com/article/550-secure-api。每次请求计入套餐的月度 API 配额。",
    },
  },
};
