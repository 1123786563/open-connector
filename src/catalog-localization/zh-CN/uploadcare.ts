import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Uploadcare",
  description: "文件上传基础设施、媒体存储与分发",
  auth: {
    api_key: {
      label: "Secret API 密钥",
      placeholder: "uploadcare_secret_key",
      description:
        "Uploadcare Secret API 密钥，用于签署 REST API 请求。在 Uploadcare 控制台创建或查看 API 密钥：https://app.uploadcare.com/projects/-/api-keys/。",
    },
  },
};
