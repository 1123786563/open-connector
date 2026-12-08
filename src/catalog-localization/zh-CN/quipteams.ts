import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Quipteams",
  description: "IT 设备采购与员工资产管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "QUIPTEAMS_API_KEY",
      description:
        "Quipteams API 密钥，作为 Bearer 令牌发送。从您的 Quipteams 账户获取或请求 API 密钥，或联系 Quipteams 支持：https://api.quipteams.com/docs",
    },
  },
};
