import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Svix",
  description: "Webhook 投递基础设施、端点与事件管理",
  auth: {
    api_key: {
      label: "认证令牌",
      placeholder: "sk_...",
      description:
        "Svix 认证令牌，用于 Authorization Bearer 请求头。可在 Svix 控制台的 API 访问页面找到：https://docs.svix.com/api-keys",
    },
  },
};
