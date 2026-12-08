import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "BigMailer",
  description: "跨品牌邮件受众与联系人列表管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "BIGMAILER_API_KEY",
      description:
        "通过 X-API-Key 请求头发送的 BigMailer REST API 密钥。请从 BigMailer API 文档和账户设置中创建或查看 API 密钥：https://docs.bigmailer.io/。",
    },
  },
};
