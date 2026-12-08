import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Cronitor",
  description: "定时任务与服务监控及状态跟踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "cronitor_api_key",
      description:
        "用作 HTTP Basic 认证用户名的 Cronitor API 密钥。请在 Cronitor 仪表板的 API 设置页面创建或查看密钥：https://cronitor.io/app/settings/api。",
    },
  },
};
