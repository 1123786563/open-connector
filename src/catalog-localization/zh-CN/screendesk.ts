import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Screendesk",
  description: "用于客服排障的屏幕录制与客户对话",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "SCREENDESK_API_TOKEN",
      description:
        "Screendesk 个人访问令牌，通过 HTTP Bearer 认证发送。可在 Profile → API 下创建或查看令牌：https://app.screendesk.io/profile/api。API 访问需要企业版计划。",
    },
  },
};
