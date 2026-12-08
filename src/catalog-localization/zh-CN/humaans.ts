import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Humaans",
  description: "员工信息与人力资源档案管理",
  auth: {
    api_key: {
      label: "API 访问令牌",
      placeholder: "HUMAANS_API_ACCESS_TOKEN",
      description:
        "随 Authorization: Bearer 请求头发送的 Humaans API 访问令牌。可在 Humaans 中创建或管理令牌；官方设置说明：https://docs.humaans.io/api/#authentication。",
    },
  },
};
