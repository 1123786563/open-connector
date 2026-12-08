import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Retently",
  description: "客户体验问卷与反馈管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "RETENTLY_API_KEY",
      description:
        "通过 X-Api-Key 请求头发送的 Retently API 密钥。请在 Retently 账户设置中创建和管理 API 密钥，并参阅官方身份验证文档：https://help.retently.com/en/articles/13106739-api-authentication-options",
    },
  },
};
