import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Trello",
  description: "通过看板、列表与卡片可视化组织工作",
  auth: {
    custom_credential: {
      fields: {
        apiKey: {
          label: "API 密钥",
          placeholder: "Trello API 密钥",
          description:
            "来自 https://trello.com/apps/admin 的 API Key 标签页的 Trello API 密钥。请勿在此处使用 API Secret 或 Atlassian API 令牌。",
        },
        apiToken: {
          label: "API 令牌",
          placeholder: "Trello API 令牌",
          description:
            "从 https://trello.com/apps/admin 中 API 密钥旁边的 Token 链接生成的 Trello API 令牌。这与 API Secret 不同。",
        },
        apiSecret: {
          label: "API Secret",
          placeholder: "Trello API Secret",
          description:
            "可选。来自 https://trello.com/apps/admin 的 API Key 标签页的 Trello API Secret。填写后，触发器投递必须携带有效的 X-Trello-Webhook 签名。",
        },
      },
    },
  },
};
