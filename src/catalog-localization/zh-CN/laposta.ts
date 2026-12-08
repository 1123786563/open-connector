import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Laposta",
  description: "电子简报与订阅邮件列表管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "LAPOSTA_API_KEY",
      description:
        "Laposta API 密钥，用作 HTTP Basic Auth 用户名，密码为空。从 Laposta 账户的“Koppelingen”页面创建密钥：https://docs.laposta.nl/article/349-hoe-kom-ik-aan-een-api-sleutel。",
    },
  },
};
