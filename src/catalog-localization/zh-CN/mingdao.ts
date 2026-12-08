import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "明道云",
  description: "可配置业务应用、数据管理与工作流",
  auth: {
    api_key: {
      label: "AppKey",
      placeholder: "MINGDAO_APP_KEY",
      description:
        "用于访问明道云应用的应用密钥。由应用管理员在应用的 API 开发文档 > 授权管理中创建：https://help.mingdao.com/api/introduction/。",
    },
  },
};
