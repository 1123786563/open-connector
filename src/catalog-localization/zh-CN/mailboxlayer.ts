import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mailboxlayer",
  description: "带投递与质量指标的邮箱验证",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MAILBOXLAYER_API_KEY",
      description:
        "Mailboxlayer 使用您的 APILayer API 密钥作为 access_key 查询参数。在您的 APILayer 账户页面中查找或轮换：https://apilayer.com/docs/article/managing-api-keys",
    },
  },
};
