import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Demodesk",
  description: "销售会议录音、转写、摘要与评分卡",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DEMODESK_API_KEY",
      description:
        "Demodesk API 密钥，作为 Bearer 令牌发送。可在 Demodesk 的 Settings > Integrations > Other 下生成，详见官方 API 参考：https://demodesk.com/api/docs/index.html",
    },
  },
};
