import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "DNSFilter",
  description: "DNS 安全过滤与网络策略管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "dnsfilter_api_token",
      description:
        "DNSFilter API 令牌，直接放在 Authorization 请求头中。可在 DNSFilter 仪表板的 Account Settings 下创建或查看 API 令牌：https://help.dnsfilter.com/hc/en-us/articles/21169189058323-API-Tokens。",
    },
  },
};
