import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PlanetScale",
  description: "托管云数据库与开发分支流程",
  auth: {
    api_key: {
      label: "服务令牌",
      placeholder: "PLANETSCALE_SERVICE_TOKEN",
      description:
        "用于验证 API 请求的 PlanetScale 服务令牌。在组织设置 > 服务令牌下创建：https://planetscale.com/docs/api/reference/service-tokens",
    },
  },
};
