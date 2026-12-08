import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Brex",
  description: "企业支出、卡交易、费用与预算管理",
  auth: {
    api_key: {
      label: "用户令牌",
      placeholder: "bxt_...",
      description:
        "Brex 用户令牌，随 Authorization: Bearer 请求头发送。请在 Brex Dashboard 开发者设置中创建或撤销令牌：https://dashboard.brex.com/settings/developer",
    },
  },
};
