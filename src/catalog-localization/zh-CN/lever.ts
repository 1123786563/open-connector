import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Lever",
  description: "招聘管道、候选人机会与招聘协作",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "LEVER_API_KEY",
      description:
        "Lever API 密钥，用作 Basic Auth 用户名。在 Lever 的设置 > 集成和 API 中创建或管理 API 密钥：https://hire.lever.co/settings/integrations。",
    },
  },
};
