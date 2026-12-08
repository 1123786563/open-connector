import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TheirStack",
  description: "企业招聘情报与技术采用信号",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ts_...",
      description:
        "TheirStack API 密钥，作为 Bearer 令牌发送。从 TheirStack API 密钥设置页面创建和管理 API 密钥：https://app.theirstack.com/settings/api-key。",
    },
  },
};
