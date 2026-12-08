import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Adobe Commerce",
  description: "在线店铺、商品目录与购物体验管理",
  auth: {
    api_key: {
      label: "管理员访问令牌",
      placeholder: "Adobe Commerce bearer token",
      description:
        "Adobe Commerce 管理员访问令牌，作为 Authorization Bearer 令牌发送。了解 Adobe Commerce API 身份验证：https://developer.adobe.com/commerce/webapi/get-started/authentication/",
    },
  },
};
