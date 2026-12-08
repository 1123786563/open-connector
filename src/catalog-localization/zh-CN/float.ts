import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Float",
  description: "团队资源排期与项目工作分配",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "FLOAT_API_TOKEN",
      description:
        "Float Bearer 令牌，用于 Authorization 头。在 Float 账户设置集成中创建或查看令牌：https://app.float.com/#/integrations/api",
    },
  },
};
