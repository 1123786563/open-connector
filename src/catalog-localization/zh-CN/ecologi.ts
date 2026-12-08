import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Ecologi",
  description: "环境项目资助与气候贡献跟踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ECOLOGI_API_KEY",
      description:
        "作为 Bearer token 发送的 Ecologi API 密钥。在官方 Impact API 页面查找您的密钥：https://ecologi.com/impact-api。",
    },
  },
};
