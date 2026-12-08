import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Runscope",
  description: "通过自动测试与共享环境监控 API",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "runscope_access_token",
      description:
        "Runscope API 监控个人访问令牌，作为 Bearer 令牌发送。在 BlazeMeter API 监控账户设置中生成或查看个人访问令牌：https://api.runscope.com/applications。",
    },
  },
};
