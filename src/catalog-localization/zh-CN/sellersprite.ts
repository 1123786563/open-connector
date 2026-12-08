import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "卖家精灵",
  description: "通过卖家精灵 API 查询亚马逊商品和关键词数据；官方 MCP 研究工具请使用卖家精灵 MCP。",
  auth: {
    api_key: {
      label: "Secret Key",
      placeholder: "SELLERSPRITE_SECRET_KEY",
      description:
        "SellerSprite Open API 密钥，随 secret-key 头发送。可在 https://open.sellersprite.com/app/list 创建或查看 API 密钥。",
    },
  },
};
