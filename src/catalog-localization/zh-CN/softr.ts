import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Softr",
  description: "通过数据库与可配置视图构建无代码应用",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "softr_personal_access_token",
      description:
        "Softr 个人访问令牌，用于 Softr-Api-Key 请求头。在 Softr 仪表板的我的账户 > API 设置中生成：https://docs.softr.io/softr-api/api-setup-and-endpoints。",
    },
  },
};
