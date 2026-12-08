import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Logo.dev",
  description: "品牌发现、企业信息与标志图片获取",
  auth: {
    api_key: {
      label: "密钥",
      placeholder: "sk_xxx",
      description:
        "Logo.dev 密钥，用于搜索和描述请求。在 API 密钥仪表板中创建，请勿使用可发布密钥：https://www.logo.dev/dashboard/api-keys",
    },
  },
};
