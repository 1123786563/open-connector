import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Formspree",
  description: "网站表单提交的托管处理服务",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "FORMSPREE_API_KEY",
      description:
        "用于 Authorization: Bearer <api_key> 头的 Formspree API 密钥。请在 Formspree 表单 API 密钥页面创建或复制一个：https://help.formspree.io/articles/the-forms-api/api-keys/。",
    },
  },
};
