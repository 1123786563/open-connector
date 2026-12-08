import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Knock",
  description: "通知工作流与多渠道用户消息",
  auth: {
    api_key: {
      label: "Secret API 密钥",
      placeholder: "sk_...",
      description:
        "以 Bearer 令牌形式发送的 Knock 秘密 API 密钥。可从 Knock 控制台的 API 密钥页面创建或复制：https://dashboard.knock.app/developer-tools/api-keys。",
    },
  },
};
