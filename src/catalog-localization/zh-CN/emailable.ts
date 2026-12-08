import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Emailable",
  description: "邮箱地址验证与批量投递质量检查",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "EMAILABLE_API_KEY",
      description:
        "随 Authorization Bearer 请求头发送的 Emailable API 密钥。在您的 Emailable 控制台 API 设置中创建或轮换：https://emailable.com/docs/api。",
    },
  },
};
