import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "卖家精灵 MCP",
  description: "通过卖家精灵 MCP 工具研究亚马逊商品和关键词；结构化 API 操作请使用卖家精灵。",
  auth: {
    api_key: {
      label: "MCP Secret Key",
      placeholder: "粘贴您的 SellerSprite MCP 密钥",
      description: "在 https://open.sellersprite.com/app/list 开通 MCP 服务并复制 Secret Key，粘贴到此处。",
    },
  },
};
