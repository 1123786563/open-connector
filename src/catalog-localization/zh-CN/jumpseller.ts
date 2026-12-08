import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Jumpseller",
  description: "在线店铺、商品目录与订单管理",
  auth: {
    api_key: {
      label: "认证令牌",
      placeholder: "JUMPSELLER_AUTH_TOKEN",
      description:
        "Jumpseller 认证令牌，与您的 API 登录名一起通过 HTTP 基本认证使用。可在 Jumpseller 管理账户侧边栏中找到这两个值：https://jumpseller.com/support/api/",
    },
  },
};
