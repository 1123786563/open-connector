import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Otter.ai",
  description: "会议转录、会话摘要与可搜索笔记",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "otter_api_key",
      description:
        "Otter.ai API 密钥，用作 Bearer 令牌。登录后从 Otter.ai 集成 > 开发者创建密钥；参见官方 API 指南：https://help.otter.ai/hc/en-us/articles/36130822688279-Otter-ai-Public-API。",
    },
  },
};
