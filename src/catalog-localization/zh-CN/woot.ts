import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Woot",
  description: "折扣购物优惠与分类特卖查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "WOOT_API_KEY",
      description:
        "Woot 开发者 API 密钥，通过 x-api-key 请求头发送。可通过官方 Woot 开发者论坛申请密钥：https://forums.woot.com/t/request-developer-api-key/734283",
    },
  },
};
