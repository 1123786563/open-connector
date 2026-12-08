import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Zenventory",
  description: "库存管理与商品记录维护",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_API_KEY",
      description:
        "Zenventory API 密钥，用作 HTTP Basic 用户名。在管理 > 用户 > API 密钥下生成：https://app.zenventory.com/admin/users/api-keys",
    },
  },
};
