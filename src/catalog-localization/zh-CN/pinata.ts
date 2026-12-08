import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Pinata",
  description: "文件托管、媒体整理与 IPFS 固定存储",
  auth: {
    api_key: {
      label: "JWT",
      placeholder: "pinata_jwt",
      description:
        "Pinata JWT，与 Authorization Bearer 请求头一起使用。从官方 API 密钥页面创建或管理 API 密钥：https://app.pinata.cloud/developers/api-keys。",
    },
  },
};
