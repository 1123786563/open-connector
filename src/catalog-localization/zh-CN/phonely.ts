import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Phonely",
  description: "带通话转录与分析的 AI 电话助手",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PHONELY_API_KEY",
      description:
        "Phonely API 密钥，随 X-Authorization 请求头发送。从你的 Phonely 个人资料设置中查看或复制：https://app.phonely.ai/settings?tab=profile。",
    },
  },
};
