import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Quriiri",
  description: "短信发送、发送方管理与送达追踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "QURIIRI_API_KEY",
      description:
        "Quriiri API 密钥，与 Authorization Bearer 请求头一起使用。在 Quriiri 的“管理”->“API 密钥”下创建或管理 API 密钥：https://docs.quriiri.fi/docs/quriiri/send-sms。",
    },
  },
};
