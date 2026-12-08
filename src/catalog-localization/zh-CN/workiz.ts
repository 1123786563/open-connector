import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Workiz",
  description: "现场服务工单管理与团队协调",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "YOUR_WORKIZ_API_TOKEN",
      description:
        "Workiz 账户 API 令牌插入官方 API 路径。在功能中心启用开发者 API，然后从设置 > 集成 > 开发者中复制令牌：https://help.workiz.com/hc/en-us/articles/18053137531409-Accessing-your-Workiz-API-credentials。",
    },
  },
};
