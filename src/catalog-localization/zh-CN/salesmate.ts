import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Salesmate",
  description: "销售客户、联系人与产品记录管理",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "salesmate_access_token",
      description:
        "随 accessToken 请求头发送的 Salesmate 访问令牌。请在 Salesmate 设置的 API 访问或 API 密钥设置中为工作区创建或查看。",
    },
  },
};
