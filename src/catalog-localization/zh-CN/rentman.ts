import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Rentman",
  description: "面向制作团队的项目与设备租赁管理",
  auth: {
    api_key: {
      label: "JWT",
      placeholder: "rentman_jwt",
      description:
        "Rentman JWT，用作 Bearer 令牌。在 Rentman 的配置 > 集成中生成；最新生成的令牌是唯一有效的令牌：https://api.rentman.net/。",
    },
  },
};
