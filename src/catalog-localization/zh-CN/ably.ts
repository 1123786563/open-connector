import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Ably",
  description: "面向联网应用的实时消息传输基础设施",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "appId.keyId:keySecret",
      description:
        "Ably API 密钥，用于 HTTP Basic 认证。可在 Ably 控制台的“应用设置 > API 密钥”中创建或查看应用 API 密钥：https://ably.com/dashboard。",
    },
  },
};
