import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "RocketReach",
  description: "职业联系人搜索与企业资料查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ROCKETREACH_API_KEY",
      description:
        "与 Api-Key 请求头一起使用的 RocketReach API 密钥。请按照此处说明从账户设置中生成：https://docs.rocketreach.co/reference/rocketreach-api",
    },
  },
};
