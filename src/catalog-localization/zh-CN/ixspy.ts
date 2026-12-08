import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "IXSPY",
  description: "速卖通商品研究与店铺经营数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_IXSPY_API_KEY",
      description:
        "IXSPY Open API 密钥，以 Bearer Token 传递。登录后从“我的密钥”复制：https://open.ixspy.com/#/account/keys。调用会按 IXSPY 当前价格消耗积分。",
    },
  },
};
