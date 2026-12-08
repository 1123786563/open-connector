import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Signaturely",
  description: "电子文档签署与签署工作空间管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "signaturely_api_key",
      description:
        "Signaturely API 密钥，随 Authorization 请求头发送。在 Signaturely 设置中创建或查看 API 密钥：https://app.signaturely.com/settings/api",
    },
  },
};
