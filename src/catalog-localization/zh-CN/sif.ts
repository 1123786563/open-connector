import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Sif",
  description: "亚马逊关键词历史与搜索需求趋势分析",
  auth: {
    api_key: {
      label: "MCP 密钥",
      placeholder: "粘贴您的 Sif MCP 密钥",
      description:
        "Sif 亚马逊分析 MCP 服务的密钥。可在 https://www.sif.com/mcp?tab=secret 创建或复制。可能需要 Sif MCP/API 会员资格和积分。",
    },
  },
};
