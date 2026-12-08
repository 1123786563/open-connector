import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Ambivo",
  description: "销售线索、联系人与客户跟进管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "AMBIVO_API_TOKEN",
      description:
        "用于 Authorization 头（Bearer 方案）的 Ambivo API 令牌。在 Ambivo 账户的集成页面生成和查看集成令牌：https://account.ambivo.com/integrations。",
    },
  },
};
