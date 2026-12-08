import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Ashby",
  description: "候选人跟踪、面试安排与招聘分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ASHBY_API_KEY",
      description:
        "Ashby API 密钥，用作 Basic Auth 用户名。在 Ashby 管理后台 > 集成 > API 密钥中创建或管理 API 密钥：https://app.ashbyhq.com/admin/api/keys。",
    },
  },
};
