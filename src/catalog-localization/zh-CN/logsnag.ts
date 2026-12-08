import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "LogSnag",
  description: "产品事件跟踪与业务指标报告",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "LOGSNAG_API_TOKEN",
      description:
        "LogSnag API 令牌，作为 Authorization: Bearer <TOKEN> 发送。从 LogSnag 设置的 API 页面创建并复制令牌；LogSnag 设置文档见 https://docs.logsnag.com/quick-start。",
    },
  },
};
