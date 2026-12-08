import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "瑞幸咖啡",
  description: "咖啡门店查询、商品选择与下单",
  auth: {
    api_key: {
      label: "MCP 令牌",
      placeholder: "粘贴您的瑞幸咖啡 MCP 令牌",
      description:
        "官方 Luckin Coffee MCP 服务的 Bearer 令牌。登录并在 https://open.lkcoffee.com/mcp 创建或复制。请保密，因为它与您的 Luckin Coffee 账户会话关联。",
    },
  },
};
