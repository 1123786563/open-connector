import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Livespace",
  description: "管理联系人、销售机会与跟进的 CRM",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "LIVESPACE_API_KEY",
      description:
        "Livespace API 密钥，随每个 API 请求发送。在“账户设置 > API”中找到：https://support.livespace.io/en/articles/3572069-api-documentation-and-information。",
    },
  },
};
