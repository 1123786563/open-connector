import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "IP2WHOIS",
  description: "域名注册记录与托管域名查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "IP2WHOIS_API_KEY",
      description:
        "IP2WHOIS API 密钥，通过 key 查询参数传递。注册免费账户即可获取密钥：https://www.ip2location.io/ip2whois-documentation",
    },
  },
};
