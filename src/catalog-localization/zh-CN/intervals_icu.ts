import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Intervals.icu",
  description: "查看运动记录、健康数据和训练计划",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "输入 API 密钥",
      description:
        "在 https://intervals.icu/settings 的 Developer Settings 生成个人 API 密钥，API 不提供从 Strava 同步的数据。",
    },
  },
};
