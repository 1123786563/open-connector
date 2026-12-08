import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "FundzWatch",
  description: "商业事件、企业线索评分与关注名单情报",
  auth: {
    api_key: {
      label: "FundzWatch API 密钥",
      placeholder: "fundz_test_... 或 fundz_live_...",
      description:
        "用于解锁评分线索、事件流、市场情报、使用情况和观察列表的 FundzWatch API 密钥。请从官方入门页面获取免费开发者密钥：https://fundzwatch.ai/onboarding",
    },
  },
};
