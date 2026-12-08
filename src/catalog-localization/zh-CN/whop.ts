import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Whop",
  description: "数字产品销售与会员商务管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "WHOP_API_KEY",
      description:
        "随 Authorization: Bearer 头发送的 Whop API 密钥。使用官方 API 密钥指南从 Whop 仪表板创建账户 API 密钥或显示应用 API 密钥：https://docs.whop.com/developer/api/quickstart#create-an-api-key。",
    },
  },
};
