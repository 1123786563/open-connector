import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Certn",
  description: "背景调查任务、检查套餐与进度跟踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "certn_api_key",
      description:
        "Certn API 密钥，作为 Authorization: Api-Key 发送。可在客户端门户的“设置 > 集成 > API 密钥”中创建和管理 API 密钥，如 https://centric-api-docs.certn.co/#authentication 所述。",
    },
  },
};
