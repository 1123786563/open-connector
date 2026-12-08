import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Typeform",
  description: "通过在线表单与问卷收集结构化回答",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "typeform_personal_access_token",
      description:
        "用于 Authorization Bearer 头的 Typeform 个人访问令牌。从“账户 > 个人令牌”创建：https://www.typeform.com/developers/get-started/personal-access-token/。",
    },
  },
};
