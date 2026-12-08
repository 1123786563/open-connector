import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "HighLevel",
  description: "客户关系管理与营销自动化",
  auth: {
    api_key: {
      label: "私有集成令牌",
      placeholder: "high_level_private_integration_token",
      description:
        "作为 bearer 令牌发送的 HighLevel 私有集成令牌。可在 HighLevel 代理设置下的私有集成中创建：https://marketplace.gohighlevel.com/docs/Authorization/PrivateIntegrationsToken",
    },
  },
};
