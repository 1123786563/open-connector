import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Zendesk",
  description: "客服工单与客户资料管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "zendesk_api_token",
      description:
        "Zendesk API 令牌，与账户子域一起用于 Basic 认证，格式为 <email>/token。在管理中心 > 应用与集成 > API > API 令牌中生成：https://support.zendesk.com/hc/en-us/articles/4408889192858-Managing-API-token-access-to-the-Zendesk-API",
    },
  },
};
