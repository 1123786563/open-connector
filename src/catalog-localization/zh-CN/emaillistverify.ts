import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "EmailListVerify",
  description: "邮件名单验证与临时邮箱检测",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "EMAILLISTVERIFY_API_KEY",
      description:
        "作为 secret 查询参数传递的 EmailListVerify API 密钥。从 API 页面获取或激活您的 API 密钥：https://emaillistverify.com/api",
    },
  },
};
