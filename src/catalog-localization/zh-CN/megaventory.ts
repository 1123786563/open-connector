import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Megaventory",
  description: "库存管理与销售采购订单处理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_API_KEY",
      description:
        "Megaventory API 密钥，在 JSON 请求体中发送。从“个人资料 > 我的个人资料”生成，点击 API 密钥图标并保存个人资料：https://help.megaventory.com/en/articles/11382998-adding-an-api-key-to-your-user-account。",
    },
  },
};
