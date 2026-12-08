import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ValidEmail",
  description: "电子邮件地址验证与可投递性检查",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_API_KEY",
      description: "登录 https://www.validemail.net/Main 后，从控制台复制 API 密钥，用于验证邮箱和查询剩余额度。",
    },
  },
};
