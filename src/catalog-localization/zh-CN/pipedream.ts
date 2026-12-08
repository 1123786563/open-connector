import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Pipedream",
  description: "应用集成与事件驱动工作流自动化",
  auth: {
    api_key: {
      label: "API 密钥或访问令牌",
      description:
        "Pipedream Bearer 凭证，用于 REST API。从 https://pipedream.com/user 复制用户 API 密钥，或在 https://pipedream.com/settings/api 中创建 OAuth 客户端并换取访问令牌。",
    },
  },
};
