import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Rippling",
  description: "员工资料与组织信息的人力资源管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "rippling_api_token",
      description:
        "Rippling API 令牌，作为 Bearer 令牌发送。从 Rippling 开发者门户创建 API 令牌，然后按照 REST API 快速入门操作：https://developer.rippling.com/documentation/rest-api/essentials/quickstart。",
    },
  },
};
