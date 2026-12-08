import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Context.dev",
  description: "网页内容提取、研究搜索与网站监测",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ctx_...",
      description:
        "请在 https://context.dev/dashboard/api-keys 创建密钥。连接检查免费，需要 Full access 或 logs:read 权限；另外授予所需 action 的权限。",
    },
  },
};
