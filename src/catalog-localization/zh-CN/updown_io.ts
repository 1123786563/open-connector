import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "updown.io",
  description: "网站端点监控与运行状态追踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "updown_api_key",
      description: "updown.io API 密钥，用于 X-API-KEY 请求头。登录以在 https://updown.io/api 查看您的 API 密钥。",
    },
  },
};
