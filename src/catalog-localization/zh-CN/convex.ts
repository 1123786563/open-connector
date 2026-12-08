import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Convex",
  description: "提供数据存储与服务端函数的应用后端",
  auth: {
    api_key: {
      label: "部署密钥",
      placeholder: "convex_deploy_key",
      description:
        "用于 Authorization Bearer 标头的 Convex 部署密钥。在 Convex 仪表板的部署设置中创建，如 https://docs.convex.dev/production/access-tokens 所述。",
    },
  },
};
