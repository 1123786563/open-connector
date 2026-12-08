import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Freshsales",
  description: "支持联系人资料与客户背景管理的销售 CRM",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "freshsales_api_key",
      description:
        "在 Authorization 标头中发送的 Freshworks CRM API 密钥。可在个人资料设置 > API 设置中找到，如 Freshworks 文档所述：https://crmsupport.freshworks.com/support/solutions/articles/50000002503-how-to-find-my-api-key-。",
    },
  },
};
