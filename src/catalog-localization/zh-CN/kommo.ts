import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Kommo",
  description: "管理线索、联系人与管道的销售 CRM",
  auth: {
    api_key: {
      label: "长期令牌",
      placeholder: "KOMMO_LONG_LIVED_TOKEN",
      description:
        "Kommo 长期令牌，用作私有集成的 Bearer 令牌。创建私有集成并从其“密钥和作用域”选项卡生成令牌：https://developers.kommo.com/docs/long-lived-token。",
    },
  },
};
