import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "盈米 MCP",
  description: "金融研究工具与投资信息查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "粘贴你的 Yingmi MCP API 密钥",
      description:
        "在 x-api-key 头中发送给 Yingmi MCP 的 API 密钥。登录，申请服务，并从 https://qieman.com/mcp/account 复制密钥。",
    },
  },
};
