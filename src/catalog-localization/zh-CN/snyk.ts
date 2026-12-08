import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Snyk",
  description: "面向开发者的安全扫描与软件漏洞管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "SNYK_API_TOKEN",
      description:
        "Snyk API 令牌用于 REST API 调用的 Authorization: token <apiKey> 标头。从 Snyk 账户设置创建个人访问令牌：https://app.snyk.io/account/personal-access-tokens。企业自动化应使用 Snyk 服务账户令牌。",
    },
  },
};
