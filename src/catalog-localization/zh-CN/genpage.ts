import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "GenPage",
  description: "个性化营销页面与受众管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "GenPage API token",
      description:
        "工作区范围的 API 令牌，作为 Bearer 认证发送。请在 GenPage 的设置 → 集成中创建：https://app.genpage.ai",
    },
  },
};
