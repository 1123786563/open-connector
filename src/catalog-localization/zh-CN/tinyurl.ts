import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TinyURL",
  description: "网址缩短与账户链接管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "tinyurl_api_token",
      description:
        "TinyURL API 令牌，随 Authorization: Bearer <token> 请求头传递。从个人资料 > API 创建，详见 https://helpdesk.tinyurl.com/faqs/how-to-create-or-modify-an-api-token-with-specific-permissions。",
    },
  },
};
