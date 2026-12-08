import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MotherDuck",
  description: "云分析数据库与组织访问管理",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "MOTHERDUCK_TOKEN",
      description:
        "用作 Admin API Bearer 令牌的 MotherDuck 访问令牌。在 MotherDuck 设置中创建或查看访问令牌：https://app.motherduck.com/settings/tokens",
    },
  },
};
