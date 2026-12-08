import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Pendo",
  description: "产品使用分析与应用内用户引导",
  auth: {
    api_key: {
      label: "集成密钥",
      placeholder: "PENDO_INTEGRATION_KEY",
      description:
        "Pendo 集成密钥，通过 x-pendo-integration-key 头发送。在 Pendo 设置 > 集成 > 集成密钥中创建：https://app.pendo.io/admin/integrationkeys。",
    },
  },
};
