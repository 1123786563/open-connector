import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SimpleTexting",
  description: "基于联系人资料与订阅列表的短信营销",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "YOUR_API_TOKEN",
      description:
        "在 https://app2.simpletexting.com/integrations/webhooks 的 Integrations > API & Webhooks 页面复制 SimpleTexting API 令牌，用于验证对账户的 API 请求。API 访问需要 SimpleTexting 审批。",
    },
  },
};
