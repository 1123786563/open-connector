import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "西柚洞察 MCP",
  description: "电商市场类目研究与卖家数据分析",
  auth: {
    api_key: {
      label: "MCP Token",
      placeholder: "粘贴您的西柚洞察 MCP Token",
      description:
        "在西柚洞察开放平台控制台复制 MCP Token，用于 Authorization Bearer 鉴权。获取方式见 https://platform.xydc.com/docs/mcp-access。请使用 MCP Token，而非 REST API Key。",
    },
  },
};
