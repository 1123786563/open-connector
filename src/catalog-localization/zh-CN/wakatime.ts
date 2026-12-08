import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "WakaTime",
  description: "编程时间追踪与开发活动分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "waka_...",
      description:
        "用于 Authorization Basic 头的 WakaTime API 密钥。从你的账户设置中获取：https://wakatime.com/api-key。",
    },
  },
};
