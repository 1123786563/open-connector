import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "StoreRocket",
  description: "管理门店定位器项目与门店信息",
  auth: {
    api_key: {
      label: "API Token",
      placeholder: "STOREROCKET_API_TOKEN",
      description:
        "在 https://storerocket.io/app/api-tokens 创建 token 并选择所需的门店权限。门店操作要求项目具备 Business 套餐的 API 访问权限。",
    },
  },
};
