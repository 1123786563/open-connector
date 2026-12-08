import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Best Buy",
  description: "消费电子商品目录、评论与门店信息",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "BESTBUY_API_KEY",
      description:
        "Best Buy 开发者 API 密钥，作为 apiKey 查询参数发送。从 Best Buy 开发者门户获取：https://developer.bestbuy.com/",
    },
  },
};
