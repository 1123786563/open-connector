import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SaaS Custom Domains",
  description: "SaaS 应用自定义域名管理与 DNS 验证",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "SCD_API_TOKEN",
      description:
        "SaaS Custom Domains API 令牌，作为 Bearer 令牌发送。请在 SaaS Custom Domains 仪表板的“设置 » API”中创建或复制：https://app.saascustomdomains.com。",
    },
  },
};
