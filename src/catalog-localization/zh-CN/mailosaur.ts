import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mailosaur",
  description: "邮件测试收件箱与自动化消息检查",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "mailosaur_api_key",
      description:
        "Mailosaur API 密钥，用作 HTTP Basic 认证密码，用户名为 api。在 Mailosaur 仪表板中创建或管理 API 密钥：https://mailosaur.com/docs/managing-your-account/api-keys。",
    },
  },
};
