import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Xata",
  description: "支持项目与数据库分支的云数据库平台",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "XATA_API_KEY",
      description:
        "作为 Authorization Bearer 令牌发送的 Xata API 密钥。使用 Xata CLI 或控制台创建和管理 API 密钥：https://xata.io/docs/platform/api-key。",
    },
  },
};
