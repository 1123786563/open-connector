import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Wise",
  description: "国际汇款与多币种金融服务",
  auth: {
    api_key: {
      label: "个人 API 令牌",
      placeholder: "wise_personal_api_token",
      description:
        "作为 Authorization Bearer 令牌发送的 Wise 个人 API 令牌。在 Wise Business 的“您的账户 > 连接和管理应用 > API 令牌”中创建或查看令牌：https://docs.wise.com/guides/developer/auth-and-security/personal-api-token。",
    },
  },
};
