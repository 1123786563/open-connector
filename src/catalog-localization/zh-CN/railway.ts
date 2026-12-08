import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Railway",
  description: "云端应用托管、部署与服务管理",
  auth: {
    api_key: {
      label: "账户或工作区令牌",
      placeholder: "RAILWAY_API_TOKEN",
      description:
        "Railway 账户或工作区令牌，作为 Bearer 令牌发送。在 https://railway.com/account/tokens 创建。项目令牌使用不同的认证请求头，不受支持。",
    },
  },
};
