import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "优麦云",
  description: "亚马逊店铺运营与广告表现分析",
  auth: {
    api_key: {
      label: "MCP Key",
      placeholder: "sk-ss-...",
      description:
        "SellerSpace MCP 密钥，通过 x-api-key 请求头发送。请按照 https://www.sellerspace.com/help/doc/how-to-get-your-sellerspace-mcp-key 在 SellerSpace 中创建并复制。该密钥仅显示一次，请妥善保管。",
    },
  },
};
