import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Planhat",
  description: "客户成功管理与企业关系档案",
  auth: {
    api_key: {
      label: "API 访问令牌",
      placeholder: "PLANHAT_API_ACCESS_TOKEN",
      description:
        "Planhat API 访问令牌，通过 Authorization Bearer 请求头发送。可在 Planhat 设置中的私有应用中生成：https://help.planhat.com/en/articles/9587349-how-to-set-up-private-apps-service-accounts-and-api-access-tokens-in-planhat",
    },
  },
};
