import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Calendly",
  description: "会议安排、可预约时段与受邀人管理",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "cal_live_pat",
      description:
        "用于 Authorization Bearer 头的 Calendly 个人访问令牌。可在 Calendly 集成页面的“API 与 Webhooks”中创建：https://calendly.com/integrations/api_webhooks",
    },
  },
};
