import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Tomba",
  description: "商业邮箱查找与电子邮件地址验证",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ta_...",
      description:
        "随 X-Tomba-Key 请求头使用的 Tomba API 密钥。可在 Tomba API 密钥页面查找或创建 API 凭据：https://app.tomba.io/api。",
    },
  },
};
