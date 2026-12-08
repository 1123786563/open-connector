import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Hex",
  description: "协作式数据分析项目与笔记本工作流",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "hxtp_... 或 hxtw_...",
      description:
        "Hex 个人访问令牌或工作区令牌，用于 Authorization Bearer 头。可从 用户设置 > 账户 > API 密钥 创建，如 https://learn.hex.tech/docs/api-integrations/api/overview#token-creation 所述。",
    },
  },
};
