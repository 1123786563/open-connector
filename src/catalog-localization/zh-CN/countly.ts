import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Countly",
  description: "应用会话、事件与用户活动分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "your-countly-api-key",
      description:
        "Countly 账户 API 密钥，作为 api_key 查询参数发送。可在 Countly 账户的 Management 菜单中找到：https://support.countly.com/hc/en-us/articles/360037092072-Server-API-Reference。",
    },
  },
};
