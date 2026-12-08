import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Gumroad",
  description: "数字商品销售、订阅与创作者电商",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "GUMROAD_ACCESS_TOKEN",
      description:
        "Gumroad 访问令牌，作为 access_token 参数传递。登录后从官方 Gumroad API 页面生成：https://gumroad.com/api。",
    },
  },
};
