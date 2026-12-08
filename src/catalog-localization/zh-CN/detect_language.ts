import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Detect Language",
  description: "附带置信度估算的自动文本语言识别",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DETECT_LANGUAGE_API_KEY",
      description:
        "Detect Language 在 Authorization bearer 请求头中使用此 API 密钥。注册并从您的 Detect Language 账户获取密钥：https://detectlanguage.com/users/sign_up",
    },
  },
};
