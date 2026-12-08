import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Keepa",
  description: "亚马逊商品监测与历史价格跟踪",
  auth: {
    api_key: {
      label: "API 访问密钥",
      placeholder: "KEEPA_API_KEY",
      description:
        "作为 key 查询参数传递的私有 Keepa API 访问密钥。订阅 Keepa 数据访问并在 https://keepa.com/#!api 查看您的密钥。",
    },
  },
};
