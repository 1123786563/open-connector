import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Userflow",
  description: "产品用户引导与用户事件追踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ak_us1_xxxx",
      description:
        "用作 Bearer 令牌的 Userflow API 密钥。在 Userflow 工作区设置中创建或查看 API 密钥：https://userflow.com/docs/api/authentication。",
    },
  },
};
