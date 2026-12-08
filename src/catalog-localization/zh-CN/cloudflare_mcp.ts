import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Cloudflare MCP",
  description: "开发文档发现与 Cloudflare 资源管理",
  auth: {
    api_key: {
      label: "Cloudflare API 令牌 / Bearer 令牌",
      placeholder: "粘贴 Cloudflare API 令牌",
      description:
        "作为 Authorization Bearer 令牌发送到官方 MCP 服务器的 Cloudflare API 令牌。在 https://dash.cloudflare.com/profile/api-tokens 创建和设置范围。",
    },
  },
};
