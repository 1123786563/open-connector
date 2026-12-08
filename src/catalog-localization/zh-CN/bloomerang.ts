import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Bloomerang",
  description: "非营利组织的支持者、捐赠人与家庭关系管理",
  auth: {
    api_key: {
      label: "私有 API 密钥",
      placeholder: "BLOOMERANG_API_KEY",
      description:
        "Bloomerang CRM 私有 API 密钥，通过 X-API-KEY 请求头发送。在“个人资料 > 我的个人资料 > API Keys 2.0”中生成：https://help.bloomerang.com/en/articles/12632849-generate-and-deactivate-private-api-keys。",
    },
  },
};
