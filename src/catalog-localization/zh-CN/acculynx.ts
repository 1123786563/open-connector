import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AccuLynx",
  description: "面向屋面工程承包商的业务与项目管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "AccuLynx API key",
      description:
        "AccuLynx API 密钥，用于 Authorization Bearer 请求头。在官方 AccuLynx API Keys 页面创建或查看您的密钥：https://my.acculynx.com/apikeys",
    },
  },
};
