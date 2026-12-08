import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "太忆空间",
  description: "语义记忆存储与对话上下文检索",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "tmk_...",
      description:
        "用于连接太忆空间托管 MCP 服务的 Agent API Key。登录 https://space.timem.cloud/console/connections，连接一个 Agent，然后复制系统生成的 API Key。",
    },
  },
};
