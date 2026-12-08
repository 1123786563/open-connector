import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Context7",
  description: "软件库文档与任务相关代码示例查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ctx7sk-...",
      description:
        "Context7 API 密钥，作为 Bearer 令牌发送。可在 Context7 仪表盘中创建和管理密钥：https://context7.com/dashboard。",
    },
  },
};
