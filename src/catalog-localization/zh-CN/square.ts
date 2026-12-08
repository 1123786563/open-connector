import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Square",
  description: "商家收款、销售终端与客户管理",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "EAAA...",
      description:
        "Square 访问令牌，用于 Authorization: Bearer 请求头。请在 Square 开发者控制台的凭据页面创建或查看个人访问令牌：https://developer.squareup.com/apps。",
    },
  },
};
