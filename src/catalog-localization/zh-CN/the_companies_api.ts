import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "The Companies API",
  description: "查询公司资料，按细分条件搜索公司并统计数量。",
  auth: {
    api_key: {
      label: "API token",
      description:
        "在 https://www.thecompaniesapi.com/settings/api-tokens 创建 API token。连接时读取用户资料验证凭据。",
    },
  },
};
