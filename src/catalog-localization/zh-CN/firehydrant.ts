import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "FireHydrant",
  description: "故障响应协作与服务影响跟踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "FIREHYDRANT_API_KEY",
      description:
        "FireHydrant API 密钥，作为 Bearer 令牌发送。在 FireHydrant 的“设置 > API 密钥”中创建，文档见 https://docs.firehydrant.com/docs/api-keys。",
    },
  },
};
