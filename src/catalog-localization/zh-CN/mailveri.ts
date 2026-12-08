import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MailVeri",
  description: "验证邮箱可投递性并查询验证额度",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MAILVERI_API_KEY",
      description:
        "在 https://app.mailveri.com/api-keys/ 创建或复制 MailVeri API 密钥，请求通过 Authorization 头发送 Bearer token。",
    },
  },
};
