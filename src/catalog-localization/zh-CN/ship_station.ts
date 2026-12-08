import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ShipStation",
  description: "电商发货、库存与仓库管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SHIPSTATION_API_KEY",
      description:
        "ShipStation API 密钥，用于 V2 API 请求的 API-Key 请求头。可在 ShipStation 账户的 API 设置中生成并复制：https://docs.shipstation.com/authentication",
    },
  },
};
