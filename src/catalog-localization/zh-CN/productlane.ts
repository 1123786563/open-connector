import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Productlane",
  description: "面向产品团队的客户反馈与关系记录",
  auth: {
    api_key: {
      label: "V2 API 密钥",
      placeholder: "pl_v2_...",
      description:
        "Productlane v2 API 密钥，与 Authorization Bearer 请求头一起使用。在 Productlane 的“设置”->“API”下创建：https://productlane.com/docs/integrations/api。",
    },
  },
};
