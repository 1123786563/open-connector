import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Loyverse",
  description: "零售收银、库存与客户档案管理",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "LOYVERSE_PERSONAL_ACCESS_TOKEN",
      description:
        "Loyverse 个人访问令牌，作为 Authorization: Bearer <token> 发送。在 Loyverse Back Office 的集成中创建：https://r.loyverse.com/dashboard/#/integrations/tokens",
    },
  },
};
