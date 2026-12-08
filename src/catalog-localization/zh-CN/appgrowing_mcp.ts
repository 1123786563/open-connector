import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AppGrowing Global MCP",
  description: "移动广告情报、素材研究与市场趋势分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk_...",
      description:
        "在 https://appgrowing-global.youcloud.com/dashboard?finance=/team/info 的个人中心 → 企业 → 概览复制 API 密钥。连接时仅检查非空；实际业务调用验证访问权限并消耗 AppGrowing 点数。说明：https://docs.appgrowing.net/mcp/installation/。",
    },
  },
};
