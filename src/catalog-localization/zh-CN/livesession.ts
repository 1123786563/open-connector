import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "LiveSession",
  description: "网站会话录制与访客行为分析",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "LIVESESSION_API_TOKEN",
      description:
        "LiveSession 个人访问令牌，作为 Authorization: Bearer <token> 发送。可从官方 API 认证文档创建或查看令牌：https://livesession.dev/docs/api/authentication",
    },
  },
};
