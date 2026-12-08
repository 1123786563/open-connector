import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Bookingmood",
  description: "预订日历与产品可用情况管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "bookingmood_api_key",
      description:
        "Bookingmood API 密钥，用作 Authorization Bearer 令牌。请在 Bookingmood 账户的 API 设置中创建或查看：https://www.bookingmood.com/en-US/api-reference。",
    },
  },
};
