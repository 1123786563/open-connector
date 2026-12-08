import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "FullContact",
  description: "人员与企业资料补全及身份匹配",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "FULLCONTACT_API_KEY",
      description:
        "作为 Authorization Bearer 令牌发送的 FullContact API 密钥。请在 FullContact 开发者门户中创建或查看密钥：https://platform.fullcontact.com/developers/api-keys。",
    },
  },
};
