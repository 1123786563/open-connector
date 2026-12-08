import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "NextDNS",
  description: "DNS 过滤、查询日志与网络分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "NEXTDNS_API_KEY",
      description:
        "NextDNS API 密钥，通过 X-Api-Key 请求头传递。可在 NextDNS 账户页面创建或查看 API 密钥：https://my.nextdns.io/account",
    },
  },
};
