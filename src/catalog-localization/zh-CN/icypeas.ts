import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Icypeas",
  description: "职业邮箱查找、验证与反向查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ICYPEAS_API_KEY",
      description:
        "直接在 Authorization 请求头中发送的 Icypeas API 密钥。可在 Icypeas 个人资料的 API 部分启用 API 访问并复制密钥：https://api-doc.icypeas.com/api-auth/access-keys。",
    },
  },
};
