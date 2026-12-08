import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Abstract",
  description: "电子邮箱地址验证与投递质量检查",
  auth: {
    api_key: {
      label: "邮箱验证 API 密钥",
      placeholder: "ABSTRACT_EMAIL_VALIDATION_API_KEY",
      description:
        "Abstract 邮箱验证 API 密钥，作为 api_key 查询参数发送。可在 Abstract 控制台的“邮箱验证 API”部分获取：https://app.abstractapi.com/api/email-validation/dashboard",
    },
  },
};
