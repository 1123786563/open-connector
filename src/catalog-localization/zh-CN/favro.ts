import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Favro",
  description: "通过卡片、看板与集合规划协作工作",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "FAVRO_API_TOKEN",
      description:
        "Favro API 令牌，用作 Basic Auth 密码。可从你的 Favro 用户资料中生成令牌：https://favro.com/developer/#tokens",
    },
  },
};
