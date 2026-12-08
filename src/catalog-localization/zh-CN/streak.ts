import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Streak",
  description: "基于 Gmail 的销售流程与客户关系管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "streak_api_key",
      description:
        "Streak API 密钥用作 HTTP Basic Auth 用户名，密码为空。从 Gmail 打开 Streak 侧边栏并转到集成 > Streak API 创建：https://streak.readme.io/docs/authentication。",
    },
  },
};
