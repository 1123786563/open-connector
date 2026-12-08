import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Demosmith",
  description: "创建带旁白的演示视频并跟踪进度",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "dsk_live_...",
      description: "付费套餐的所有者或管理员可在 https://app.demosmith.ai/developers 创建 API 密钥。",
    },
  },
};
