import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "HoneyHive",
  description: "AI 应用评测与测试数据集管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "HONEYHIVE_API_KEY",
      description:
        "以 Bearer 令牌形式发送的项目级 HoneyHive API 密钥。可在“设置 > 项目 > API 密钥”下创建：https://app.us.honeyhive.ai/settings/project/keys。",
    },
  },
};
