import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ONLYOFFICE DocSpace",
  description: "协作文档空间与共享文件管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ONLYOFFICE_API_KEY",
      description:
        "作为 Bearer token 发送的 ONLYOFFICE DocSpace API 密钥。可在 DocSpace 的“设置 > 开发者工具 > API 密钥”中创建：https://api.onlyoffice.com/docspace/api-backend/get-started/authentication/api-keys/。",
    },
  },
};
