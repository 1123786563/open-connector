import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Hoop",
  description: "安全基础设施访问与会话管理",
  auth: {
    api_key: {
      label: "Hoop API 密钥",
      placeholder: "hpk_...",
      description:
        "以 Bearer 令牌形式使用的 Hoop 托管 API 密钥。可在 Hoop Web App 的“设置 > API 密钥”中创建或查看，或参阅 https://hoop.dev/docs/setup/apis/api-key。",
    },
  },
};
