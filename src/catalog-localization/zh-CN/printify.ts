import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Printify",
  description: "按需印刷商品与电商订单履约",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "printify_personal_access_token",
      description:
        "Printify 个人访问令牌，作为 Bearer 令牌发送。在“我的个人资料”->“连接”中创建并选择其作用域：https://printify.com/app/account/connections。",
    },
  },
};
