import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "EasyPost",
  description: "承运商对接、地址处理与包裹追踪基础设施",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "EASYPOST_API_KEY",
      description:
        "EasyPost API 密钥，用作 Basic 认证的用户名。可在 EasyPost 账户设置中创建或管理密钥：https://app.easypost.com/account/settings?tab=api-keys",
    },
  },
};
