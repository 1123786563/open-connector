import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "麦当劳中国 MCP",
  description: "中国境内餐厅发现、菜单信息与用餐服务",
  auth: {
    api_key: {
      label: "MCP 令牌",
      placeholder: "麦当劳中国 MCP 令牌",
      description:
        "发送到 https://mcp.mcd.cn 的令牌，作为 Authorization Bearer 令牌。在 https://open.mcd.cn/mcp/doc 激活 MCP 访问并复制令牌。",
    },
  },
};
