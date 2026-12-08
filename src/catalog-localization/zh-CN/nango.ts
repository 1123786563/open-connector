import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Nango",
  description: "应用集成与授权连接管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "NANGO_API_KEY",
      description:
        "Nango API 密钥，作为 Bearer 令牌发送。在 https://app.nango.dev 的环境设置 > API 密钥中创建或查看密钥。",
    },
  },
};
