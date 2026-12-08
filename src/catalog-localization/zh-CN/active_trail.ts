import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ActiveTrail",
  description: "邮件与短信营销及受众分组管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "active_trail_api_token",
      description:
        "ActiveTrail API 令牌，用作 Authorization 请求头。可在 ActiveTrail 网页界面的“设置 > API 应用”中创建令牌，如官方 API 指南所述：https://webapi.mymarketing.co.il/api/docs/Guides",
    },
  },
};
