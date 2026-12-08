import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "OpenSEO MCP",
  description: "研究关键词、追踪搜索排名、查看网站审计和 SEO 报告",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "oseo_...",
      description:
        "前往 https://app.openseo.so，选择要连接的工作区，在 Settings > API keys 创建密钥并粘贴到此处。连接后可按你的账号权限访问该工作区。",
    },
  },
};
