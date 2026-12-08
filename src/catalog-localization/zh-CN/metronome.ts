import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Metronome",
  description: "按用量计费与客户账单分析",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "METRONOME_BEARER_TOKEN",
      description:
        "Metronome API 令牌，通过 Authorization Bearer 头发送。在 Metronome 的“连接 > API 令牌和 Webhooks”下创建：https://docs.metronome.com/api-reference/authentication。",
    },
  },
};
