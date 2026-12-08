import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Formsite",
  description: "在线表单、提交结果与 Webhook 通知",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "formsite_access_token",
      description:
        "用于 Authorization bearer 头的 Formsite 访问令牌。请在 Formsite 账户的“设置 > 集成 > Formsite API”中复制：https://support.formsite.com/hc/en-us/articles/46181026038931-API。",
    },
  },
};
