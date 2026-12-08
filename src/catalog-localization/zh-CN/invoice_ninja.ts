import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Invoice Ninja",
  description: "客户开票、付款记录与账单管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "Invoice Ninja API 令牌",
      description:
        "Invoice Ninja API 令牌，随 X-API-TOKEN 头发送。可在 设置 > 账户管理 > 集成 > API 令牌 下创建或查看：https://invoiceninja.github.io/docs/api-reference/invoice-ninja-api-reference。",
    },
  },
};
