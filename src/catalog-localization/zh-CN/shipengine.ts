import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ShipEngine",
  description: "多承运商运费查询、地址验证与账户管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SHIPENGINE_API_KEY",
      description:
        "ShipEngine API 密钥，用作 API-Key 请求头。可在 ShipEngine 账户设置中创建或管理密钥：https://www.shipengine.com/docs/auth/",
    },
  },
};
