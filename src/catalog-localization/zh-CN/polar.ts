import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Polar",
  description: "数字产品销售、账单与订阅管理",
  auth: {
    api_key: {
      label: "组织访问令牌",
      placeholder: "POLAR_OAT",
      description:
        "Polar 组织访问令牌，作为 Bearer 令牌发送。在 Polar 组织设置中创建 OAT：https://polar.sh/docs/api-reference/introduction#authentication。",
    },
  },
};
