import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Sorftime MCP",
  description: "通过 Sorftime MCP 工具研究亚马逊市场和查找 1688 货源；结构化 API 操作请使用 Sorftime。",
  auth: {
    api_key: {
      label: "MCP Key",
      placeholder: "Sorftime MCP Key",
      description: "在 https://seller.sorftime.com/mcp?apk=1 获取 MCP 密钥，对应 MCP 服务地址中的 key 参数。",
    },
  },
};
