import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Vida",
  description: "用于企业通话、预约安排与客户支持的 AI 助手",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "VIDA_API_TOKEN",
      description:
        "Vida API 令牌，作为 token 查询参数传递。可在付费 Vida 账户的“设置 → 开发者”中创建或管理令牌：https://vida.io/docs/api-reference/authentication",
    },
  },
};
