import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Momentum.io",
  description: "销售会议情报与会话信号分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MOMENTUM_API_KEY",
      description:
        "Momentum API 密钥，通过 X-API-Key 头发送。在 Momentum 仪表盘的“集成”页面启用 API 访问并创建密钥：https://docs.momentum.io/api-access。",
    },
  },
};
