import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "FastMoss MCP",
  description: "TikTok Shop 商品、达人与市场情报",
  auth: {
    api_key: {
      label: "MCP API Key",
      placeholder: "粘贴 FastMoss MCP API Key",
      description:
        "登录 https://developers.fastmoss.com/ 创建 MCP API Key 并管理 MCP Credits。获取方式见 https://developer.fastmoss.com/zh/docs/mcp/setup。请使用已开通 MCP 的 Key；REST API 购买记录和网站会员不代表已获得 MCP 权限。",
    },
  },
};
