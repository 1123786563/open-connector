import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "DeskTime",
  description: "员工工时跟踪与项目工作管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DESKTIME_API_KEY",
      description:
        "DeskTime API 密钥，作为 apiKey 查询参数传递。可在官方 API 介绍中链接的 DeskTime API 设置页面创建或查看：https://help.desktime.com/hc/en-us/articles/25494558790685-Introduction-to-the-DeskTime-API",
    },
  },
};
