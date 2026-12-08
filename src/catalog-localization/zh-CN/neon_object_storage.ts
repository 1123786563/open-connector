import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Neon Object Storage",
  description: "管理 Neon 分支上的存储桶与对象",
  auth: {
    api_key: {
      label: "API Key",
      placeholder: "napi_...",
      description: "在 Neon Console 的 Account settings > API keys 创建密钥：https://neon.com/docs/manage/api-keys。",
    },
  },
};
