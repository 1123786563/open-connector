import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Amplitude",
  description: "产品事件统计与用户行为分析",
  auth: {
    api_key: {
      label: "密钥",
      placeholder: "AMPLITUDE_SECRET_KEY",
      description:
        "Amplitude 项目密钥，用作 Dashboard REST API 请求的 Basic Auth 密码。可在 Amplitude Settings > Projects > General > Secret Key 中找到：https://amplitude.com/docs/apis/authentication。",
    },
  },
};
